import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Calendar, Clock, Mail, AlertTriangle } from "lucide-react";
import Header from "@/components/Header";
import { trackPurchase } from "@/lib/facebook-conversions";
import { supabase } from "@/integrations/supabase/client";
import { reportClientError } from "@/lib/error-reporter";

const BookingSuccess = () => {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('booking_id');
  const setupIntentParam = searchParams.get('setup_intent');
  const redirectStatus = searchParams.get('redirect_status');

  const [finalizeState, setFinalizeState] = useState<'idle' | 'finalizing' | 'done' | 'error'>(
    // If we arrived from a 3DS redirect (Stripe appends setup_intent &
    // redirect_status to return_url), we still need to finalize. Otherwise
    // the synchronous BookingQuote path already finalized.
    bookingId && (setupIntentParam || redirectStatus) ? 'finalizing' : 'done'
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    trackPurchase({ currency: 'AUD' });
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (!bookingId || finalizeState !== 'finalizing') return;

    (async () => {
      try {
        // Stripe always appends redirect_status; only finalize on success.
        if (redirectStatus && redirectStatus !== 'succeeded') {
          reportClientError({
            stage: 'BookingSuccess.3ds.non-success',
            severity: 'warning',
            message: `3DS redirect_status=${redirectStatus}`,
            booking_id: bookingId,
            error_code: redirectStatus,
            context: { setup_intent: setupIntentParam, redirect_status: redirectStatus },
          });
          throw new Error(`Card setup did not complete (${redirectStatus}).`);
        }
        const { error } = await supabase.functions.invoke('create-payment', {
          body: { booking_id: bookingId },
        });
        if (error) throw error;
        if (!cancelled) setFinalizeState('done');
      } catch (err: any) {
        if (cancelled) return;
        reportClientError({
          stage: 'BookingSuccess.finalize',
          severity: 'error',
          message: err?.message ?? String(err),
          booking_id: bookingId,
          context: { setup_intent: setupIntentParam, redirect_status: redirectStatus },
        });
        setErrorMessage(err?.message || 'Could not finalize booking.');
        setFinalizeState('error');
      }
    })();

    return () => { cancelled = true; };
  }, [bookingId, finalizeState, redirectStatus]);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24 lg:pt-28">
      <div className="bg-white shadow-sm">
        <Header />
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="p-8">
              {finalizeState === 'finalizing' && (
                <div className="mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Confirming your booking…</h1>
                  <p className="text-gray-600">Please don't close this page.</p>
                </div>
              )}

              {finalizeState === 'error' && (
                <div className="mb-6">
                  <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h1>
                  <p className="text-gray-700 mb-2">{errorMessage}</p>
                  <p className="text-sm text-gray-500">
                    Please contact us at <a href="mailto:contact@tidystarcleaning.com.au" className="underline">contact@tidystarcleaning.com.au</a>
                    {bookingId ? <> with booking ID <span className="font-mono">{bookingId}</span></> : null}.
                  </p>
                </div>
              )}

              {finalizeState === 'done' && (
                <>
                  <div className="mb-6">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
                    <p className="text-lg text-gray-600">
                      Thank you for booking with Tidy Star Cleaning (TidyStar Cleaning) - Sydney's trusted home cleaning service
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <h2 className="text-xl font-semibold mb-4">What happens next?</h2>
                    <div className="space-y-3 text-left">
                      <div className="flex items-start gap-3">
                        <Mail className="w-5 h-5 text-primary mt-0.5" />
                        <span className="text-gray-700">You'll receive a confirmation email shortly with all your booking details</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-primary mt-0.5" />
                        <span className="text-gray-700">We'll contact you 24-48 hours before your scheduled service</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-primary mt-0.5" />
                        <span className="text-gray-700">Our professional cleaners will arrive at your scheduled time</span>
                      </div>
                    </div>
                  </div>

                  {bookingId && (
                    <div className="mb-6">
                      <p className="text-sm text-gray-500">
                        Booking ID: <span className="font-mono">{bookingId}</span>
                      </p>
                    </div>
                  )}

                  <div className="flex justify-center">
                    <Button asChild>
                      <Link to="/">Return Home</Link>
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;
