import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, CreditCard } from "lucide-react";
import Header from "@/components/Header";
import { supabase } from "@/integrations/supabase/client";
import { reportClientError, reportStripeError } from "@/lib/error-reporter";

const stripePromise = loadStripe(
  "pk_live_51PojuWP7mx4NgsI0azXY2ugNdWH39sjSVcZ1IluYqPiqpPrdlqEkOJDulCAd8DnY44xZKVxA4noBKYzqhieiwJ0R00mvUVF9a1",
);

type FinalizeResult = { status: string; last_error: string | null };

const UpdateCardForm = ({
  bookingId,
  setupIntentId,
  clientSecret,
  onDone,
}: {
  bookingId: string;
  setupIntentId: string;
  clientSecret: string;
  onDone: (result: FinalizeResult) => void;
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setBusy(true);
    setErr(null);

    try {
      const { error: submitError } = await elements.submit();
      if (submitError) {
        reportStripeError("UpdateCard.elements.submit", submitError, {
          severity: "info",
          booking_id: bookingId,
        });
        setErr(submitError.message || "Card details invalid");
        setBusy(false);
        return;
      }

      const { error: confirmError } = await stripe.confirmSetup({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/booking/update-card?booking=${bookingId}&finalized=1`,
        },
        redirect: "if_required",
      });
      if (confirmError) {
        reportStripeError("UpdateCard.confirmSetup", confirmError, {
          severity: confirmError.type === "validation_error" ? "info" : "warning",
          booking_id: bookingId,
        });
        setErr(confirmError.message || "Card setup failed");
        setBusy(false);
        return;
      }

      const { data, error } = await supabase.functions.invoke("update-card-finalize", {
        body: { booking_id: bookingId, setup_intent_id: setupIntentId },
      });
      if (error) {
        reportClientError({
          stage: "UpdateCard.finalize",
          severity: "error",
          message: error.message || "update-card-finalize failed",
          booking_id: bookingId,
          context: { invoke_error: error },
        });
        setErr(error.message || "Could not save card");
        setBusy(false);
        return;
      }
      // Surface "saved card but hold still failed" gray-area as a warning so
      // the admin sees a customer who's stuck.
      const result = data as FinalizeResult;
      if (result?.status === "hold_failed") {
        reportClientError({
          stage: "UpdateCard.retry-hold-still-failed",
          severity: "warning",
          message: result.last_error || "Hold retry failed after card update",
          booking_id: bookingId,
          context: { finalize_result: result },
        });
      }
      onDone(result);
    } catch (e: any) {
      reportClientError({
        stage: "UpdateCard.submit.unhandled",
        severity: "error",
        message: e?.message ?? String(e),
        booking_id: bookingId,
        context: { error_name: e?.name, error_stack: String(e?.stack ?? "").slice(0, 800) },
      });
      setErr(e?.message || "Could not save card");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <PaymentElement options={{ layout: "accordion" }} />
      {err && <p className="text-sm text-red-600">{err}</p>}
      <Button type="submit" disabled={busy} className="w-full">
        {busy ? "Saving…" : "Save new card"}
      </Button>
    </form>
  );
};

const UpdateCard = () => {
  const [searchParams] = useSearchParams();
  // Accept both ?booking=X (recovery email) and ?booking_id=X (manual links).
  const bookingId = searchParams.get("booking") || searchParams.get("booking_id");
  const finalizedFlag = searchParams.get("finalized");

  const [state, setState] = useState<"loading" | "ready" | "done" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [setupIntentId, setSetupIntentId] = useState<string | null>(null);
  const [firstName, setFirstName] = useState<string | null>(null);
  const [serviceDate, setServiceDate] = useState<string | null>(null);
  const [finalizeResult, setFinalizeResult] = useState<FinalizeResult | null>(null);

  // If we're returning from a 3DS redirect, Stripe appends setup_intent and
  // redirect_status. Finalize against those before showing the form again.
  const redirectSetupIntent = searchParams.get("setup_intent");
  const redirectStatus = searchParams.get("redirect_status");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!bookingId) {
        setErrorMsg("Missing booking id in URL.");
        setState("error");
        return;
      }

      // 3DS-return path.
      if (redirectSetupIntent && finalizedFlag) {
        try {
          if (redirectStatus && redirectStatus !== "succeeded") {
            reportClientError({
              stage: "UpdateCard.3ds.non-success",
              severity: "warning",
              message: `3DS redirect_status=${redirectStatus}`,
              booking_id: bookingId,
              error_code: redirectStatus,
              context: { setup_intent: redirectSetupIntent },
            });
            throw new Error(`Card setup did not complete (${redirectStatus}).`);
          }
          const { data, error } = await supabase.functions.invoke("update-card-finalize", {
            body: { booking_id: bookingId, setup_intent_id: redirectSetupIntent },
          });
          if (error) throw error;
          if (cancelled) return;
          setFinalizeResult(data as FinalizeResult);
          setState("done");
          return;
        } catch (e: any) {
          if (cancelled) return;
          reportClientError({
            stage: "UpdateCard.3ds.finalize",
            severity: "error",
            message: e?.message ?? String(e),
            booking_id: bookingId,
            context: { setup_intent: redirectSetupIntent, redirect_status: redirectStatus },
          });
          setErrorMsg(e?.message || "Could not save card");
          setState("error");
          return;
        }
      }

      // Initial load — mint a fresh SetupIntent.
      try {
        const { data, error } = await supabase.functions.invoke("update-card-init", {
          body: { booking_id: bookingId },
        });
        if (error) throw error;
        if (cancelled) return;
        setClientSecret(data.clientSecret);
        setSetupIntentId(data.setupIntentId);
        setFirstName(data.first_name ?? null);
        setServiceDate(data.preferred_date ?? null);
        setState("ready");
      } catch (e: any) {
        if (cancelled) return;
        reportClientError({
          stage: "UpdateCard.init",
          severity: "error",
          message: e?.message ?? String(e),
          booking_id: bookingId,
        });
        setErrorMsg(e?.message || "Could not start card update");
        setState("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [bookingId, redirectSetupIntent, redirectStatus, finalizedFlag]);

  const elementsOptions = useMemo(
    () =>
      clientSecret
        ? {
            clientSecret,
            appearance: { theme: "stripe" as const },
          }
        : undefined,
    [clientSecret],
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24 lg:pt-28">
      <div className="bg-white shadow-sm">
        <Header />
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-xl mx-auto">
          <Card>
            <CardContent className="p-8">
              {state === "loading" && (
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                  <p className="text-gray-600">Loading…</p>
                </div>
              )}

              {state === "ready" && clientSecret && setupIntentId && (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <CreditCard className="w-6 h-6 text-primary" />
                    <h1 className="text-2xl font-semibold">Update your payment method</h1>
                  </div>
                  <p className="text-sm text-gray-600 mb-6">
                    {firstName ? <>Hi {firstName}, </> : null}
                    your previous card couldn't be authorised
                    {serviceDate ? <> for your booking on <b>{serviceDate}</b></> : null}.
                    Enter a new card below to keep your booking. We'll re-attempt the
                    hold once you save.
                  </p>
                  <Elements stripe={stripePromise} options={elementsOptions}>
                    <UpdateCardForm
                      bookingId={bookingId!}
                      setupIntentId={setupIntentId}
                      clientSecret={clientSecret}
                      onDone={(r) => {
                        setFinalizeResult(r);
                        setState("done");
                      }}
                    />
                  </Elements>
                </>
              )}

              {state === "done" && (
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h1 className="text-2xl font-bold mb-2">Card saved</h1>
                  {finalizeResult?.status === "hold_placed" ? (
                    <p className="text-gray-700 mb-4">
                      Your booking is back on track — we've successfully placed the hold
                      on your new card.
                    </p>
                  ) : finalizeResult?.status === "hold_failed" ? (
                    <p className="text-gray-700 mb-4">
                      We saved your new card but the hold attempt failed:{" "}
                      <span className="font-mono text-sm">{finalizeResult.last_error}</span>.
                      Please contact us at{" "}
                      <a href="mailto:contact@tidystarcleaning.com.au" className="underline">
                        contact@tidystarcleaning.com.au
                      </a>
                      .
                    </p>
                  ) : (
                    <p className="text-gray-700 mb-4">
                      Your new card is on file. We'll attempt the hold again automatically
                      before your service.
                    </p>
                  )}
                  <Button asChild>
                    <Link to="/">Return Home</Link>
                  </Button>
                </div>
              )}

              {state === "error" && (
                <div className="text-center">
                  <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                  <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
                  <p className="text-gray-700 mb-4">{errorMsg}</p>
                  <p className="text-sm text-gray-500">
                    Please email us at{" "}
                    <a href="mailto:contact@tidystarcleaning.com.au" className="underline">
                      contact@tidystarcleaning.com.au
                    </a>{" "}
                    {bookingId ? <>with booking ID <span className="font-mono">{bookingId}</span></> : null}.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UpdateCard;
