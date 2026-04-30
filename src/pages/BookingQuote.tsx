import { useState, useMemo, useEffect } from "react";
import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, CreditCard, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkles, Clock, Home, Bed, ChefHat, ShowerHead, House, Sparkles as DeepCleanIcon, Star, Brush, Info, Minus, Plus, Crown, Circle, ChevronDown, ChevronUp } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { loadStripe } from "@stripe/stripe-js";
import { reportClientError, reportStripeError } from "@/lib/error-reporter";
import {
  Elements,
  PaymentElement,
  PaymentRequestButtonElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
const stripePromise = loadStripe("pk_live_51PojuWP7mx4NgsI0azXY2ugNdWH39sjSVcZ1IluYqPiqpPrdlqEkOJDulCAd8DnY44xZKVxA4noBKYzqhieiwJ0R00mvUVF9a1");

// PaymentForm component to handle card input
const PaymentForm = ({ bookingData, onSuccess, onError, onBack, onCouponApply }: {
  bookingData: any;
  onSuccess: (data?: any) => void;
  onError: (error: string) => void;
  onBack: () => void;
  onCouponApply: (code: string) => void;
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentRequest, setPaymentRequest] = useState<any>(null);
  const [localCouponCode, setLocalCouponCode] = useState("");

  // Initialize Google Pay / Apple Pay (Setup-mode: $0.00 verification, no immediate charge).
  React.useEffect(() => {
    if (stripe) {
      const pr = stripe.paymentRequest({
        country: 'AU',
        currency: 'aud',
        total: {
          // Wallet APIs require a non-negative amount but we are only saving the
          // card here. Show the quoted total so the user understands the
          // booking value; the actual hold/capture happens later server-side.
          label: 'Cleaning Service (card on file)',
          amount: bookingData.total_cents,
          pending: true,
        },
        requestPayerName: true,
        requestPayerEmail: true,
      });

      pr.canMakePayment().then(result => {
        if (result) setPaymentRequest(pr);
      });

      pr.on('cancel', () => {
        reportClientError({
          stage: 'BookingQuote.wallet.cancel',
          severity: 'info',
          message: 'User cancelled wallet payment sheet',
          email: bookingData?.email,
        });
      });

      pr.on('paymentmethod', async (ev) => {
        let booking_id: string | undefined;
        try {
          const setupResp = await supabase.functions.invoke('create-setup-intent', {
            body: { bookingData },
          });
          if (setupResp.error || !setupResp.data?.clientSecret) {
            ev.complete('fail');
            reportClientError({
              stage: 'BookingQuote.wallet.create-setup-intent',
              severity: 'error',
              message: setupResp.error?.message || 'create-setup-intent returned no clientSecret',
              email: bookingData?.email,
              context: { invoke_error: setupResp.error ?? null, response_keys: Object.keys(setupResp.data ?? {}) },
            });
            onError('Could not start card setup. Please try again.');
            return;
          }
          ({ booking_id } = setupResp.data);
          const { clientSecret } = setupResp.data;

          const { error: confirmError } = await stripe.confirmCardSetup(clientSecret, {
            payment_method: ev.paymentMethod.id,
          });
          if (confirmError) {
            ev.complete('fail');
            reportStripeError('BookingQuote.wallet.confirmCardSetup', confirmError, {
              severity: 'warning',
              booking_id,
              email: bookingData?.email,
            });
            onError(confirmError.message || 'Card setup failed');
            return;
          }
          ev.complete('success');

          const { data, error: invokeError } = await supabase.functions.invoke('create-payment', {
            body: { booking_id },
          });
          if (invokeError) {
            reportClientError({
              stage: 'BookingQuote.wallet.create-payment',
              severity: 'error',
              message: invokeError.message || 'create-payment failed after wallet setup',
              booking_id,
              email: bookingData?.email,
              context: { invoke_error: invokeError },
            });
            throw invokeError;
          }
          onSuccess({ ...data, booking_id });
        } catch (error: any) {
          ev.complete('fail');
          reportClientError({
            stage: 'BookingQuote.wallet.unhandled',
            severity: 'error',
            message: error?.message ?? String(error),
            booking_id,
            email: bookingData?.email,
            context: { error_name: error?.name, error_stack: String(error?.stack ?? '').slice(0, 800) },
          });
          onError('Payment setup failed. Please try again.');
        }
      });
    }
  }, [stripe, bookingData]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);
    let booking_id: string | undefined;

    try {
      // Validate the PaymentElement input.
      const { error: submitError } = await elements.submit();
      if (submitError) {
        reportStripeError('BookingQuote.elements.submit', submitError, {
          severity: 'info',
          email: bookingData?.email,
        });
        onError(submitError.message || 'Card details invalid');
        setIsProcessing(false);
        return;
      }

      // 1) Server-side: create Stripe customer + SetupIntent + booking row in
      //    `pending_card_save`. Persisting the booking BEFORE confirmSetup
      //    means a 3DS redirect can never orphan us.
      const setupResp = await supabase.functions.invoke('create-setup-intent', {
        body: { bookingData },
      });
      if (setupResp.error || !setupResp.data?.clientSecret) {
        reportClientError({
          stage: 'BookingQuote.create-setup-intent',
          severity: 'error',
          message: setupResp.error?.message || 'create-setup-intent returned no clientSecret',
          email: bookingData?.email,
          context: { invoke_error: setupResp.error ?? null, response_keys: Object.keys(setupResp.data ?? {}) },
        });
        onError('Could not start card setup. Please try again.');
        setIsProcessing(false);
        return;
      }
      ({ booking_id } = setupResp.data);
      const { clientSecret } = setupResp.data;

      // 2) Confirm the SetupIntent client-side. No money moves; this just
      //    validates and saves the card. If the bank requires 3DS, the user
      //    is redirected to `return_url` — `/booking-success` reads
      //    booking_id from the URL and calls create-payment to finalize.
      const { error: confirmError } = await stripe.confirmSetup({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/booking-success?booking_id=${booking_id}`,
          payment_method_data: {
            billing_details: {
              name: `${bookingData.first_name} ${bookingData.last_name}`,
              email: bookingData.email,
              address: {
                line1: bookingData.street_address,
                line2: bookingData.unit_number || '',
                city: bookingData.suburb,
                postal_code: bookingData.postcode,
                state: bookingData.state,
                country: 'AU',
              },
            },
          },
        },
        redirect: 'if_required',
      });

      if (confirmError) {
        reportStripeError('BookingQuote.confirmSetup', confirmError, {
          // Card declines / 3DS-failures are user-visible "warnings"; pure
          // validation issues are "info".
          severity: confirmError.type === 'validation_error' ? 'info' : 'warning',
          booking_id,
          email: bookingData?.email,
        });
        onError(confirmError.message || 'Card setup failed');
        setIsProcessing(false);
        return;
      }

      // 3) Synchronous (non-redirect) finalize. If we got here without being
      //    redirected, finalize now. The 3DS-redirect path runs the same
      //    finalize call from /booking-success — both paths are idempotent.
      const { data, error: invokeError } = await supabase.functions.invoke('create-payment', {
        body: { booking_id },
      });
      if (invokeError) {
        reportClientError({
          stage: 'BookingQuote.create-payment',
          severity: 'error',
          message: invokeError.message || 'create-payment finalize failed',
          booking_id,
          email: bookingData?.email,
          context: { invoke_error: invokeError },
        });
        throw invokeError;
      }

      onSuccess({ ...data, booking_id });
    } catch (error: any) {
      console.error('Payment error:', error);
      reportClientError({
        stage: 'BookingQuote.handleSubmit.unhandled',
        severity: 'error',
        message: error?.message ?? String(error),
        booking_id,
        email: bookingData?.email,
        context: { error_name: error?.name, error_stack: String(error?.stack ?? '').slice(0, 800) },
      });
      onError('There was an error processing your booking. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-1 md:px-4">
      <div className="bg-white p-3 md:p-8 rounded-lg border mx-auto">
        {/* Coupon/Gift Voucher Code Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Coupon/Gift Voucher Code</h3>
          <p className="text-sm text-gray-600 mb-4">
            Got a coupon, special offer, or gift voucher code? Enter it here
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Insert code"
              value={localCouponCode}
              onChange={(e) => setLocalCouponCode(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              type="button"
              onClick={() => {
                onCouponApply(localCouponCode);
                if (localCouponCode.toUpperCase() === "META10") {
                  setLocalCouponCode(localCouponCode); // Keep the code visible
                }
              }}
              className="px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Apply
            </button>
          </div>
        </div>

        {/* Your card information Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Your card information</h3>
          <p className="text-sm text-gray-600 mb-4">
            Enter your card information below. We'll place a <strong>hold on your card 2 days before</strong> the service (equal to the quoted amount), but <strong><u>you'll only be charged the day after the service has been completed</u></strong>. Cancel or change your booking for free anytime up to 24 hours in advance.
          </p>
        </div>

        {/* Card Form */}
        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div className="w-full">
            <PaymentElement 
              options={{
                layout: "accordion",
                defaultValues: {
                  billingDetails: {
                    name: `${bookingData.first_name} ${bookingData.last_name}`,
                    email: bookingData.email,
                  }
                },
                fields: {
                  billingDetails: {
                    address: 'never'
                  }
                },
                wallets: {
                  googlePay: 'auto',
                  applePay: 'auto'
                }
              }}
            />
          </div>

          {/* Terms and Privacy Policy */}
          <p className="text-sm text-gray-600 text-center">
            By clicking the Book Now button you are agreeing to our{" "}
            <a href="#" className="text-primary hover:underline">Terms of Service</a> and{" "}
            <a href="#" className="text-primary hover:underline">Privacy Policy</a>
          </p>

          <div className="flex gap-3 mt-6">
            <button 
              type="button" 
              onClick={onBack}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 font-medium"
            >
              Back
            </button>
            <Button 
              type="submit" 
              disabled={!stripe || isProcessing}
              className="flex-1 bg-primary text-white hover:bg-primary/90 font-medium py-3 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
              size="lg"
              id="book-now-button"
              aria-label="Book cleaning service now"
            >
              {isProcessing ? "Processing..." : "Book Now"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const BookingQuote = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const prefill = (location.state as { prefill?: {
    selectedService?: string;
    selectedBedrooms?: number;
    selectedBathrooms?: number;
    selectedLaundries?: number;
    selectedStoreys?: number;
  } } | null)?.prefill;
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState(prefill?.selectedService ?? "");
  const [selectedBedrooms, setSelectedBedrooms] = useState<number | null>(prefill?.selectedBedrooms ?? null);
  const [selectedStoreys, setSelectedStoreys] = useState<number | null>(prefill?.selectedStoreys ?? null);
  const [selectedBathrooms, setSelectedBathrooms] = useState<number | null>(prefill?.selectedBathrooms ?? null);
  const [selectedLaundries, setSelectedLaundries] = useState<number | null>(prefill?.selectedLaundries ?? null);
  const [showValidationErrors, setShowValidationErrors] = useState(false);
  const [showTestimonials, setShowTestimonials] = useState(false);
  const [currentStep, setCurrentStep] = useState(() => {
    if (!prefill?.selectedService) return 1;
    if (prefill.selectedService === "Hourly Clean") return 3;
    return 2;
  });
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [extraQuantities, setExtraQuantities] = useState<Record<string, number>>({});
  const [selectedFrequency, setSelectedFrequency] = useState("");
  const [selectedFrequencyError, setSelectedFrequencyError] = useState(false);
  const [step4ValidationErrors, setStep4ValidationErrors] = useState({
    date: false,
    time: false,
    firstName: false,
    lastName: false,
    email: false,
    street: false,
    suburb: false,
    postcode: false,
    state: false
  });
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("");
  const [isFlexible, setIsFlexible] = useState<string>("");
  const [dateDisplayText, setDateDisplayText] = useState("Select a date");
  const [contactInfo, setContactInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: ""
  });
  const [address, setAddress] = useState({
    unit: "",
    street: "",
    postcode: "",
    suburb: "",
    state: ""
  });
  const [additionalInfo, setAdditionalInfo] = useState({
    entry: "",
    parking: "",
    pets: "",
    bondClean: "",
    notes: ""
  });
  const [showMobileDetails, setShowMobileDetails] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [openTooltip, setOpenTooltip] = useState<string | null>(null);

  // Scroll to top when step changes (works on both desktop and mobile)
  useEffect(() => {
    const scrollToTop = () => {
      // Try multiple scroll methods for better mobile compatibility
      if (window.scrollTo) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      // Fallback for older browsers/devices
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    // Small delay to ensure DOM is updated
    const timeoutId = setTimeout(scrollToTop, 50);
    
    return () => clearTimeout(timeoutId);
  }, [currentStep]);

  // Extras pricing configuration
  const extrasPricing = {
    "deep-initial": 59.09, // $65 / 1.1 (Deep/Initial Clean for General Clean)
    "deep-clean": 59.09, // $65 / 1.1 (Deep Clean for End of Lease)
    "carpet-steam": 62.73, // $69 / 1.1 per area for all service types
    "wall-washing": 62.73, // $69 / 1.1 per hour for Deep Clean and End of Lease
    "inside-windows": 58.18, // $64 / 1.1 for 1-3 bedroom homes (General/Deep), Included for End of Lease
    "sliding-doors": 30.91, // $34 / 1.1 per set (1 set included for End of Lease)
    "blinds": 30.00, // $33 / 1.1 per set for all service types
    "extra-oven": 58.18, // $64 / 1.1 for End of Lease (additional ovens)
    "inside-oven": 58.18, // $64 / 1.1 for General/Deep Clean, Included for End of Lease
    "rangehood": 58.18, // $64 / 1.1 for General/Deep Clean, Included for End of Lease
    "inside-fridge": 30.91, // $34 / 1.1 for Deep Clean and End of Lease
    "inside-dishwasher": 30.91, // $34 / 1.1 for Deep Clean and End of Lease
    "inside-cupboards": 58.18, // $64 / 1.1 per hour for Deep Clean, Included for End of Lease
    "tumble-dryer": 30.91, // $34 / 1.1 for Deep Clean and End of Lease
    "small-balcony": 30.91, // $34 / 1.1 each for all service types
    "large-balcony": 58.18, // $64 / 1.1 each for all service types
    "garage-sweep": 30.91, // $34 / 1.1 per car spot for Deep Clean and End of Lease
    "flea-treatment": 180.91, // $199 / 1.1 for End of Lease
    "change-bedsheets": 15.45 // $17 / 1.1 per bed for General and Deep Clean
  };

  // Pricing calculation logic
  const pricing = useMemo(() => {
    let basePrice = 0;
    
    // Base pricing based on service type and home size
    if (selectedService) {
      // Base prices for each service type (ex-GST, original prices were GST-inclusive)
      const basePrices = {
        "General Clean": 117.27, // 129 / 1.1
        "Deep Clean": 176.36, // 194 / 1.1
        "End of Lease/Bond Clean": 326.36, // 359 / 1.1
        "Hourly Clean": 180 // 198 / 1.1 (Base price for 3 hours minimum)
      };
      
      basePrice = basePrices[selectedService as keyof typeof basePrices] || 0;
      
      // For Hourly Clean, calculate based on hours (minimum 3)
      if (selectedService === "Hourly Clean") {
        const selectedHours = selectedBedrooms || 3; // Using selectedBedrooms for hours in hourly service
        const additionalHours = Math.max(0, selectedHours - 3);
        basePrice = 180 + (additionalHours * 60); // 180 for first 3 hours, 60 per additional hour (66/1.1)
      } else if (selectedBedrooms) {
        // Bedroom increments for non-hourly services (ex-GST)
        const bedroomIncrements = {
          "General Clean": [0, 9.09, 31.82, 40.91, 18.18, 27.27], // All divided by 1.1
          "Deep Clean": [0, 9.09, 31.82, 71.82, 45.45, 27.27],
          "End of Lease/Bond Clean": [0, 36.36, 86.36, 86.36, 145.45, 45.45]
        };
        
        const increments = bedroomIncrements[selectedService as keyof typeof bedroomIncrements];
        if (increments && selectedBedrooms > 1) {
          // Add cumulative increments for bedrooms
          for (let i = 2; i <= selectedBedrooms && i <= 6; i++) {
            basePrice += increments[i - 1];
          }
        }
        
        // Storey increments (same for all non-hourly services, ex-GST)
        if (selectedStoreys && selectedStoreys > 1) {
          if (selectedStoreys === 2) {
            basePrice += 31.82; // 35 / 1.1 (1→2 storey)
          } else if (selectedStoreys >= 3) {
            basePrice += 31.82 + 30.91; // (35 + 34) / 1.1 (1→2 + 2→3 storey)
          }
        }
        
        // Bathroom increments (same for all services): +$22.73 each additional bathroom (25/1.1)
        if (selectedBathrooms && selectedBathrooms > 1) {
          basePrice += (selectedBathrooms - 1) * 22.73;
        }
        
        // Laundry increments (same for all services): +$26.36 each additional laundry (29/1.1)
        if (selectedLaundries && selectedLaundries > 0) {
          basePrice += selectedLaundries * 26.36;
        }
      }
    }

    // Add extras pricing
    let extrasPrice = 0;

    selectedExtras.forEach(extraId => {
      let baseExtraPrice = extrasPricing[extraId as keyof typeof extrasPricing] || 0;
      
      // Handle special pricing for End of Lease cleaning (some services are included)
      if (selectedService === "End of Lease/Bond Clean") {
        // These services are included in End of Lease cleaning, so price is 0
        if (["inside-oven", "rangehood", "inside-windows", "inside-cupboards"].includes(extraId)) {
          baseExtraPrice = 0;
        }
        // For sliding doors, first set is included, additional sets are $34
        if (extraId === "sliding-doors") {
          const quantity = extraQuantities[extraId] || 1;
          baseExtraPrice = Math.max(0, quantity - 1) * 30.91; // First set free, additional sets $34/1.1
          extrasPrice += baseExtraPrice;
          return;
        }
      }
      
      const quantity = extraQuantities[extraId] || 1;
      extrasPrice += baseExtraPrice * quantity;
    });

    const totalBeforeDiscount = basePrice + extrasPrice;
    
    // No sitewide discount by default
    let discountPercentage = 0;

    const discountAmount = (totalBeforeDiscount * discountPercentage) / 100;
    
    // Apply coupon discount (cumulative - 10% off original total, not after frequency discount)
    const couponDiscountAmount = couponDiscount > 0 ? (totalBeforeDiscount * couponDiscount) / 100 : 0;
    
    const subtotal = totalBeforeDiscount - discountAmount - couponDiscountAmount;
    const calculatedGst = subtotal * 0.1;
    const calculatedTotal = subtotal + calculatedGst;
    
    // Round up total to nearest dollar
    const roundedTotal = Math.ceil(calculatedTotal);
    
    // Adjust GST to account for the rounding difference
    const adjustedGst = calculatedGst + (roundedTotal - calculatedTotal);

    return {
      basePrice,
      extrasPrice,
      servicePrice: basePrice, // Add servicePrice property
      subtotal: Math.round(subtotal * 100) / 100,
      gst: Math.round(adjustedGst * 100) / 100,
      total: roundedTotal,
      totalCents: roundedTotal * 100,
      discountPercentage,
      discountAmount: Math.round(discountAmount * 100) / 100,
      couponDiscountAmount: Math.round(couponDiscountAmount * 100) / 100
    };
  }, [selectedService, selectedBedrooms, selectedBathrooms, selectedStoreys, selectedLaundries, selectedExtras, extraQuantities, selectedFrequency, couponDiscount]);

  // Extras that require quantity selection
  const quantityExtras = ["carpet-steam", "sliding-doors", "blinds", "small-balcony", "large-balcony", "change-bedsheets", "garage-sweep", "extra-oven", "wall-washing"];

  // Coupon validation function
  const handleCouponApply = (code: string) => {
    if (code.toUpperCase() === "META10") {
      setCouponDiscount(10);
      toast({
        title: "Coupon Applied!",
        description: "10% discount has been applied to your booking.",
      });
    } else if (code.trim() === "") {
      setCouponDiscount(0);
    } else {
      toast({
        title: "Invalid Coupon",
        description: "The coupon code you entered is not valid.",
        variant: "destructive",
      });
    }
  };

  const services = [
    {
      id: "general",
      name: "General Clean",
      icon: "/lovable-uploads/520cddf8-6493-4dd0-a2c7-d9053b8a89cb.png",
      description: "General Cleaning is best suited for weekly or fortnightly services."
    },
    {
      id: "deep",
      name: "Deep Clean",
      icon: "/lovable-uploads/7814c837-d2b6-4402-bf93-4c9122390d71.png",
      description: "Deep Cleaning is more thorough."
    },
    {
      id: "endlease",
      name: "End of Lease/Bond Clean",
      icon: "/lovable-uploads/5410d5ea-434c-4c92-82dc-66b657a9fb52.png",
      description: "End of Lease/Bond Cleaning is designed for people moving out of or into a property."
    },
    {
      id: "hourly",
      name: "Hourly Clean",
      icon: "/lovable-uploads/378066bc-77d5-4fde-9ed8-f84a7ba0b7d2.png",
      description: "Hourly Cleaning is best for partial cleaning services where the whole property does not need to be cleaned."
    }
  ];

  // Define extras options based on service type
  const getAllExtrasOptions = () => [
    { 
      id: "deep-initial", 
      name: "Deep/Initial Clean", 
      icon: "/lovable-uploads/4726f548-05ad-433c-95fc-4aa9d2d7bc8b.png",
      description: "Extra time for your cleaners to tackle built-up dust, grime, or mould. See FAQ/checklist for details.",
      services: ["General Clean"]
    },
    { 
      id: "deep-clean", 
      name: "Deep Clean", 
      icon: "/lovable-uploads/4726f548-05ad-433c-95fc-4aa9d2d7bc8b.png",
      description: "Extra time for your cleaners to tackle built-up dust, grime, or mould. See FAQ/checklist for details.",
      services: ["End of Lease/Bond Clean"]
    },
    { 
      id: "carpet-steam", 
      name: "Carpet Steam Cleaning (per room/area)", 
      icon: "/lovable-uploads/4dc7e5fd-c47b-4742-bdbe-ea5315ed566a.png",
      description: "Priced per room/area, please select the total number of areas that need the carpets steam cleaned including stairs, hallway, walk-in robe, living/dining, etc. For areas larger than 10 square meters, please add 2 'areas'.",
      services: ["General Clean", "Deep Clean", "End of Lease/Bond Clean"]
    },
    { 
      id: "wall-washing", 
      name: "Wall Washing (1 hour)", 
      icon: "/lovable-uploads/aa5c047c-4f24-454a-803c-ee109b47e4db.png",
      description: "1 hour of wall washing service to clean marks, scuffs, and general dirt from walls.",
      services: ["Deep Clean", "End of Lease/Bond Clean"]
    },
    { 
      id: "inside-windows", 
      name: "Inside Windows", 
      icon: "/lovable-uploads/27360c90-5161-4d0f-a91a-51b322c50a31.png",
      description: "1 hour of glass cleaning (window interiors only) includes window sills and tracks. If more time is required, then our cleaners will let you know on the day.",
      services: ["General Clean", "Deep Clean"]
    },
    { 
      id: "sliding-doors", 
      name: "Sliding Glass Doors (per set)", 
      icon: "/lovable-uploads/5d746d37-4048-47d7-a05d-b5d04e9c86c6.png",
      description: "Cleaning for interiors and exteriors of glass doors (including tracks). Please select the correct number of sets of glass doors we need to clean.",
      services: ["General Clean", "Deep Clean", "End of Lease/Bond Clean"]
    },
    { 
      id: "blinds", 
      name: "Blinds (per piece/fixture)", 
      icon: "/lovable-uploads/99788c32-4c37-42c0-abcf-268eee38195f.png",
      description: "Wet-wiping of Venetians, shutters, or other blinds - please select the correct number of blinds we need to clean.",
      services: ["General Clean", "Deep Clean", "End of Lease/Bond Clean"]
    },
    { 
      id: "extra-oven", 
      name: "Extra Oven/Steamer Etc.", 
      icon: "/lovable-uploads/e7a9e249-e754-449a-a183-e562543efc85.png",
      description: "Professional cleaning of additional ovens, steamers, or other cooking appliances.",
      services: ["End of Lease/Bond Clean"]
    },
    { 
      id: "inside-oven", 
      name: "Inside the Oven", 
      icon: "/lovable-uploads/e7a9e249-e754-449a-a183-e562543efc85.png",
      description: "Professional cleaning of the oven interior, including oven trays and racks.",
      services: ["General Clean", "Deep Clean"]
    },
    { 
      id: "rangehood", 
      name: "Rangehood", 
      icon: "/lovable-uploads/864c7375-a99a-4d36-bdaf-5c0413a14bee.png",
      description: "Cleaning of the rangehood above your stove, including the rangehood filters.",
      services: ["General Clean", "Deep Clean"]
    },
    { 
      id: "inside-fridge", 
      name: "Inside Fridge (must be empty)", 
      icon: "/lovable-uploads/c9110605-cdb9-48eb-be4f-2dc20fade7f4.png",
      description: "Professional cleaning of the inside of your refrigerator. Please ensure the fridge is completely empty before our arrival.",
      services: ["Deep Clean", "End of Lease/Bond Clean"]
    },
    { 
      id: "inside-dishwasher", 
      name: "Inside Dishwasher", 
      icon: "/lovable-uploads/423350d3-6551-4baf-96d8-c0e8823fc17a.png",
      description: "Deep cleaning of the inside of your dishwasher, including filters and interior surfaces.",
      services: ["Deep Clean", "End of Lease/Bond Clean"]
    },
    { 
      id: "inside-cupboards", 
      name: "Inside Cupboards (must be empty)", 
      icon: "/lovable-uploads/a1f17203-154b-4b93-98e3-f952b1b634ad.png",
      description: "Cleaning the inside of cupboards and cabinets. Please ensure all cupboards are completely empty before our arrival.",
      services: ["Deep Clean"]
    },
    { 
      id: "small-balcony", 
      name: "Small Balcony/Deck/Patio (up to 12m sq.)", 
      icon: "/lovable-uploads/42a2ba34-c494-485a-a10c-866cdd631131.png",
      description: "Dust, remove cobwebs, sweep & mop balcony, deck, or patio. Wipe down table and chairs, and wipe down rails.",
      services: ["General Clean", "Deep Clean", "End of Lease/Bond Clean"]
    },
    { 
      id: "large-balcony", 
      name: "Large Balcony/Deck/Patio (>12m sq.)", 
      icon: "/lovable-uploads/42a2ba34-c494-485a-a10c-866cdd631131.png",
      description: "Dust, remove cobwebs, sweep & mop balcony, deck, or patio. Wipe down table and chairs, and wipe down rails.",
      services: ["General Clean", "Deep Clean", "End of Lease/Bond Clean"]
    },
    { 
      id: "tumble-dryer", 
      name: "Tumble Dryer", 
      icon: "/lovable-uploads/62742e78-4485-4924-b7ee-accf5b690676.png",
      description: "Professional cleaning of your tumble dryer, including lint removal and interior cleaning.",
      services: ["End of Lease/Bond Clean"]
    },
    { 
      id: "garage-sweep", 
      name: "Garage Sweep & Tidy (per car spot)", 
      icon: "/lovable-uploads/42a2ba34-c494-485a-a10c-866cdd631131.png",
      description: "Sweep and tidy your garage area. Priced per car parking spot.",
      services: ["Deep Clean", "End of Lease/Bond Clean"]
    },
    { 
      id: "flea-treatment", 
      name: "End of Lease Flea Treatment", 
      icon: "/lovable-uploads/4f37f118-6180-45f8-a06b-27b9cb6f7e70.png",
      description: "This is necessary if you've had pets in your rental property. Our partnered pest control service technician will fumigate your property the day after your clean to ensure you can get your bond back.",
      services: ["End of Lease/Bond Clean"]
    },
    { 
      id: "change-bedsheets", 
      name: "Change Bedsheets", 
      icon: "/lovable-uploads/ac6f1a79-771d-4d79-b33a-5784419d88b3.png",
      description: "Select how many beds need their sheets changed.",
      services: ["General Clean", "Deep Clean"]
    }
  ];

  // Filter extras based on selected service
  const extrasOptions = getAllExtrasOptions().filter(extra => 
    extra.services.includes(selectedService)
  );

  const handleNext = () => {
    if (currentStep === 1) {
      // For hourly clean, only require service selection and hours (stored in selectedBedrooms)
      if (selectedService === "Hourly Clean") {
        if (!selectedService || !selectedBedrooms) {
          setShowValidationErrors(true);
          return;
        }
      } else {
        // For other services, require all fields
        if (!selectedService || !selectedBedrooms || !selectedBathrooms || selectedLaundries === null || !selectedStoreys) {
          setShowValidationErrors(true);
          return;
        }
      }
      
      // For hourly clean, skip step 2 (extras) and go directly to step 3 (frequency)
      if (selectedService === "Hourly Clean") {
        setCurrentStep(3);
      } else {
        setCurrentStep(2);
      }
    } else if (currentStep === 2) {
      // End of lease is always a one-off — skip the frequency step.
      if (selectedService === "End of Lease/Bond Clean") {
        setSelectedFrequency("One Time");
        setSelectedFrequencyError(false);
        setCurrentStep(4);
      } else {
        setCurrentStep(3);
      }
    } else if (currentStep === 3) {
      if (!selectedFrequency) {
        setSelectedFrequencyError(true);
        toast({
          title: "Please select a frequency",
          description: "Choose how often you'd like the cleaning service.",
          variant: "destructive",
        });
        return;
      }
      setSelectedFrequencyError(false);
      setCurrentStep(4);
    } else if (currentStep === 4) {
      // Validate required fields and set errors
      const errors = {
        date: !selectedDate,
        time: !selectedTime,
        firstName: !contactInfo.firstName,
        lastName: !contactInfo.lastName,
        email: !contactInfo.email,
        street: !address.street,
        suburb: !address.suburb,
        postcode: !address.postcode,
        state: !address.state
      };
      
      setStep4ValidationErrors(errors);
      
      if (Object.values(errors).some(error => error)) {
        toast({
          title: "Please fill in all required fields",
          description: "Complete all the booking details before proceeding to payment.",
          variant: "destructive",
        });
        return;
      }

      // Fire-and-forget lead notification email so we can follow up if they don't complete payment
      try {
        const extrasPayload = selectedExtras.map((name) => ({
          name,
          quantity: extraQuantities[name] ?? 1,
        }));
        void fetch("/api/send-lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service: selectedService,
            bedrooms: selectedBedrooms,
            bathrooms: selectedBathrooms,
            laundries: selectedLaundries,
            storeys: selectedStoreys,
            extras: extrasPayload,
            frequency: selectedFrequency,
            date: selectedDate ? selectedDate.toDateString() : "",
            time: selectedTime,
            isFlexible,
            contact: contactInfo,
            address,
            additionalInfo,
          }),
        }).catch(() => { /* non-blocking */ });
      } catch { /* non-blocking */ }

      setCurrentStep(5);
    }
  };

  const handleBack = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
    } else if (currentStep === 3) {
      // For hourly clean, go back to step 1 (skip step 2)
      if (selectedService === "Hourly Clean") {
        setCurrentStep(1);
      } else {
        setCurrentStep(2);
      }
    } else if (currentStep === 4) {
      // End of lease skipped step 3 going forward — skip it on the way back too.
      if (selectedService === "End of Lease/Bond Clean") {
        setCurrentStep(2);
      } else {
        setCurrentStep(3);
      }
    } else if (currentStep === 5) {
      setCurrentStep(4);
    }
  };

  const toggleExtra = (extraId: string) => {
    if (quantityExtras.includes(extraId)) {
      // For quantity extras, set initial quantity to 1 if not selected, remove if selected
      if (selectedExtras.includes(extraId)) {
        setSelectedExtras(prev => prev.filter(id => id !== extraId));
        setExtraQuantities(prev => {
          const updated = { ...prev };
          delete updated[extraId];
          return updated;
        });
      } else {
        setSelectedExtras(prev => [...prev, extraId]);
        setExtraQuantities(prev => ({ ...prev, [extraId]: 1 }));
      }
    } else {
      // For non-quantity extras, simple toggle
      setSelectedExtras(prev => 
        prev.includes(extraId) 
          ? prev.filter(id => id !== extraId)
          : [...prev, extraId]
      );
    }
  };

  const updateQuantity = (extraId: string, change: number) => {
    setExtraQuantities(prev => {
      const currentQuantity = prev[extraId] || 0;
      const newQuantity = Math.max(0, currentQuantity + change);
      
      if (newQuantity === 0) {
        // Remove from selected extras if quantity becomes 0
        setSelectedExtras(prevSelected => prevSelected.filter(id => id !== extraId));
        const updated = { ...prev };
        delete updated[extraId];
        return updated;
      } else {
        // Add to selected extras if not already there
        if (!selectedExtras.includes(extraId)) {
          setSelectedExtras(prevSelected => [...prevSelected, extraId]);
        }
        return { ...prev, [extraId]: newQuantity };
      }
    });
  };

  const testimonials = [
    {
      name: "Clare W.",
      suburb: "Enmore",
      rating: 5,
      text: "Friendly, reliable, & affordable. Have used TidyStar Cleaning 5 times and have been extremely satisfied with the attention to detail and professionalism of their cleaners. Highly recommend."
    },
    {
      name: "Matt K.", 
      suburb: "Coogee",
      rating: 5,
      text: "Fantastic! I used TidyStar Cleaning for my last end of lease clean and had an awesome experience then too. In the last month I tried 2 other cleaning services and was massively disappointed with both of them. I should have just paid the extra 10 bucks and used TidyStar Cleaning from the beginning."
    },
    {
      name: "Allison S.",
      suburb: "Turramurra", 
      rating: 5,
      text: "This is a small but excellent company. Love the email updates and system the company uses to keep their customers informed. Dean the manager is highly professional and a pleasure to work with, Rose and her cleaning team did a *fantastic* job."
    }
  ];

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gray-50 overflow-x-hidden pt-20 sm:pt-24 lg:pt-28">
      <div className="bg-white shadow-sm">
        <Header />
      </div>

      {/* Fixed Order Summary for Mobile */}
      <div className="lg:hidden fixed top-[66px] sm:top-[80px] md:top-[88px] left-0 right-0 z-40 bg-primary text-white shadow-lg">
        <div 
          className="px-4 py-3 cursor-pointer"
          onClick={() => setShowMobileDetails(!showMobileDetails)}
        >
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-sm">Order Summary</h3>
              <div className="flex items-center gap-1">
                <span className="text-xs opacity-90">See details</span>
                {showMobileDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold">$ {pricing.total.toFixed(2)}</div>
            </div>
          </div>
        </div>
        
        {/* Mobile Details Dropdown */}
        {showMobileDetails && (
          <div className="border-t border-white/20 px-4 py-4 bg-primary">
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span>Service</span>
                <div className="text-right">
                  <div>{selectedService || "Not selected"}</div>
                  {selectedService && <div>$ {pricing.servicePrice.toFixed(2)}</div>}
                </div>
              </div>
              
              {/* For Hourly Clean, show number of hours */}
              {selectedService === "Hourly Clean" && selectedBedrooms && (
                <div className="flex justify-between text-sm">
                  <span>Hours</span>
                  <span className="font-medium">{selectedBedrooms} hours</span>
                </div>
              )}
              
              {/* For non-hourly services, show home size details */}
              {selectedService && selectedService !== "Hourly Clean" && (selectedBedrooms || selectedBathrooms || selectedLaundries !== null || selectedStoreys) && (
                <div className="flex justify-between text-sm">
                  <span>Home size</span>
                  <div className="text-right">
                    {selectedBedrooms && <div>{selectedBedrooms} Bedroom Home</div>}
                    {selectedBathrooms && <div>{selectedBathrooms} Bathrooms</div>}
                    {selectedLaundries !== null && <div>{selectedLaundries} Laundry room/cupboard</div>}
                    {selectedStoreys && <div>{selectedStoreys} Storey/Levels</div>}
                  </div>
                </div>
              )}

              {/* Selected Extras with individual pricing */}
              {selectedExtras.length > 0 && (
                <>
                  <div className="flex justify-between text-sm">
                    <span>Extras</span>
                    <span></span>
                  </div>
                  {selectedExtras.map((extraId) => {
                    const extra = extrasOptions.find(e => e.id === extraId);
                    const quantity = extraQuantities[extraId] || 1;
                    const extraPrice = extrasPricing[extraId as keyof typeof extrasPricing] || 0;
                    const totalExtraPrice = extraPrice * quantity;
                    
                    // Create a shorter display name
                    let displayName = extra?.name || '';
                    if (quantity > 1 && quantityExtras.includes(extraId)) {
                      displayName = `${quantity} ${displayName}`;
                    } else if (quantity > 1) {
                      displayName = `${quantity} ${displayName}`;
                    }
                    
                    return (
                      <div key={extraId} className="flex justify-between text-sm pl-4">
                        <span className="text-xs opacity-90 truncate max-w-[200px]">
                          {displayName}
                        </span>
                        <span className="text-xs">$ {totalExtraPrice.toFixed(2)}</span>
                      </div>
                    );
                  })}
                </>
              )}

              {/* Selected Frequency */}
              {selectedFrequency && (
                <div className="flex justify-between text-sm">
                  <span>Frequency</span>
                  <div className="text-right">
                    <div>{selectedFrequency}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-white/20 pt-4 space-y-2">
              {pricing.discountAmount > 0 && (
                <div className="flex justify-between text-sm text-yellow-300">
                  <span>Discount ({pricing.discountPercentage}% off)</span>
                  <span>-$ {pricing.discountAmount.toFixed(2)}</span>
                </div>
              )}
              {pricing.couponDiscountAmount > 0 && (
                <div className="flex justify-between text-sm text-yellow-300">
                  <span>Coupon Discount ({couponDiscount}% off)</span>
                  <span>-$ {pricing.couponDiscountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm border-t border-white/20 pt-2">
                <span>Subtotal</span>
                <span>$ {pricing.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>GST</span>
                <span>$ {pricing.gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t border-white/20 pt-2">
                <span>Total Price</span>
                <span>$ {pricing.total.toFixed(2)}</span>
              </div>
            </div>
            
            {/* Hide Details Button */}
            <div className="border-t border-white/20 pt-3">
              <button
                onClick={() => setShowMobileDetails(false)}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 text-sm text-white/90 hover:text-white hover:bg-white/10 rounded transition-colors"
              >
                <span>Hide details</span>
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="container mx-auto px-4 md:px-4 py-8 pt-20 lg:pt-24 max-w-7xl">
        <div className="grid lg:grid-cols-3 gap-4 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-4 md:p-8">
              {/* Header - Only show on step 1 */}
              {currentStep === 1 && (
                <div className="mb-8">
                   <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
                     Create a quote & complete your booking
                   </h1>
                   <p className="text-sm md:text-base text-gray-600 mb-2">
                     Complete steps 1 & 2 to create a quote. Then complete steps 3 & 4 to create your booking. Having trouble? Call us on{" "}
                     <a href="tel:0414134081" className="text-blue-600 hover:underline">
                       0414 134 081
                     </a>
                   </p>
                </div>
              )}

              {/* Progress Steps */}
              <div className="mb-8">
                <div className="flex justify-between items-center max-w-md mx-auto">
                  {[1, 2, 3, 4, 5].map((step, index) => (
                    <div key={step} className="flex items-center flex-1">
                      <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-semibold ${
                        currentStep >= step ? "bg-primary text-white" : "bg-gray-300 text-gray-600"
                      }`}>
                        {step}
                      </div>
                      {index < 4 && (
                        <div className={`flex-1 h-0.5 mx-1 md:mx-2 ${
                          currentStep > step ? "bg-primary" : "bg-gray-300"
                        }`}></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {currentStep === 1 && (
                <>
                  {/* Step 1 Header */}
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <Badge variant="default" className="mr-3 bg-primary text-white whitespace-nowrap">Step 1</Badge>
                      <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 sm:mb-0">General information</h2>
                    </div>
                  </div>

                  {/* Service Selection */}
                  <div className="mb-8">
                    <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">What kind of clean do you need?</h3>
                    {showValidationErrors && !selectedService && (
                      <div className="text-red-500 text-sm mb-2">Please select a service type</div>
                    )}
                    
                    <div className="text-sm sm:text-base text-gray-600 space-y-1 mb-3 sm:mb-4 leading-relaxed">
                      <p>General Cleaning is best suited for weekly or fortnightly services.</p>
                      <p>Deep Cleaning is more thorough.</p>
                      <p>End of Lease/Bond Cleaning is designed for people moving out of or into a property.</p>
                      <p>Hourly Cleaning is best for partial cleaning services where the whole property does not need to be cleaned.</p>
                    </div>
                    <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                      Click to see our <Link to="/faq" className="text-blue-600 hover:underline">Cleaning Checklists</Link>
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {services.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => {
                            setSelectedService(service.name);
                            setShowValidationErrors(false);
                          }}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            selectedService === service.name
                              ? "border-primary bg-primary text-white"
                              : showValidationErrors && !selectedService
                              ? "border-red-500 hover:border-red-400"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                           <div className="flex flex-col items-center text-center space-y-2">
                             <img
                               src={service.icon}
                               alt={service.name}
                               className={`w-16 h-16 transition-all ${
                                 selectedService === service.name
                                   ? "brightness-0 invert"
                                   : ""
                               }`}
                               loading="lazy"
                               decoding="async"
                             />
                             <span className="font-medium">{service.name}</span>
                           </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Home Size - Only show after service selection and for non-hourly services */}
                  {selectedService && selectedService !== "Hourly Clean" && (
                    <div className="mb-8">
                      <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">How big is your home?</h3>
                      {showValidationErrors && (!selectedBedrooms || !selectedBathrooms || selectedLaundries === null || !selectedStoreys) && (
                        <div className="text-red-500 text-sm mb-2">Please select all home size options</div>
                      )}
                      <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                        We use this information to estimate the overall size of your property.
                      </p>
                      <div className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 space-y-1 leading-relaxed">
                        <p>If you have a <strong>studio/office/sunroom</strong>, please add an additional 'bedroom'.</p>
                        <p>If you have a separate toilet/powder room, please add an additional 'bathroom' for the sake of simplicity.</p>
                        <p>This will ensure your quote is accurate.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {/* Bedrooms */}
                        <div>
                          <h4 className="font-medium mb-3">Bedrooms</h4>
                          <div className="flex gap-3 flex-wrap">
                            {[1, 2, 3, 4, 5, 6].map((num) => (
                              <button
                                key={num}
                                onClick={() => {
                                  setSelectedBedrooms(num);
                                  setShowValidationErrors(false);
                                }}
                                className={`w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 font-medium transition-all ${
                                  selectedBedrooms === num
                                    ? "border-primary bg-primary text-white"
                                    : showValidationErrors && !selectedBedrooms
                                    ? "border-red-500 hover:border-red-400"
                                    : "border-gray-300 hover:border-gray-400"
                                }`}
                              >
                                {num === 6 ? "6+" : num}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Storeys */}
                        <div>
                          <h4 className="font-medium mb-3">Storeys</h4>
                          <div className="flex gap-3 flex-wrap">
                            {[1, 2, 3].map((num) => (
                              <button
                                key={num}
                                onClick={() => {
                                  setSelectedStoreys(num);
                                  setShowValidationErrors(false);
                                }}
                                className={`w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 font-medium transition-all ${
                                  selectedStoreys === num
                                    ? "border-primary bg-primary text-white"
                                    : showValidationErrors && !selectedStoreys
                                    ? "border-red-500 hover:border-red-400"
                                    : "border-gray-300 hover:border-gray-400"
                                }`}
                              >
                                {num}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Bathrooms */}
                        <div>
                          <h4 className="font-medium mb-3">Bathrooms</h4>
                          <div className="flex gap-3 flex-wrap">
                            {[1, 2, 3, 4, 5, 6].map((num) => (
                              <button
                                key={num}
                                onClick={() => {
                                  setSelectedBathrooms(num);
                                  setShowValidationErrors(false);
                                }}
                                className={`w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 font-medium transition-all ${
                                  selectedBathrooms === num
                                    ? "border-primary bg-primary text-white"
                                    : showValidationErrors && !selectedBathrooms
                                    ? "border-red-500 hover:border-red-400"
                                    : "border-gray-300 hover:border-gray-400"
                                }`}
                              >
                                {num === 6 ? "6+" : num}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Laundries */}
                        <div>
                          <h4 className="font-medium mb-3">Laundries</h4>
                          <div className="flex gap-3 flex-wrap">
                            {[0, 1, 2].map((num) => (
                              <button
                                key={num}
                                onClick={() => {
                                  setSelectedLaundries(num);
                                  setShowValidationErrors(false);
                                }}
                                className={`w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 font-medium transition-all ${
                                  selectedLaundries === num
                                    ? "border-primary bg-primary text-white"
                                    : showValidationErrors && selectedLaundries === null
                                    ? "border-red-500 hover:border-red-400"
                                    : "border-gray-300 hover:border-gray-400"
                                }`}
                              >
                                {num}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Hourly Clean Specific Form */}
                  {selectedService === "Hourly Clean" && (
                    <div className="mb-8 space-y-6">
                      {/* Labour Hours Dropdown */}
                      <div>
                        <h3 className="text-2xl font-semibold mb-4">How many labour hours?</h3>
                        {showValidationErrors && !selectedBedrooms && (
                          <div className="text-red-500 text-sm mb-2">Please select the number of hours</div>
                        )}
                        <Select 
                          onValueChange={(value) => {
                            setSelectedBedrooms(parseInt(value)); // Using bedrooms field to store hours
                            setSelectedBathrooms(1); // Set defaults for required fields
                            setSelectedStoreys(1);
                            setSelectedLaundries(0);
                            setShowValidationErrors(false);
                          }} 
                          value={selectedBedrooms?.toString() || ""}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Choose hours" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({length: 22}, (_, i) => i + 3).map((hours) => (
                              <SelectItem key={hours} value={hours.toString()}>
                                {hours} {hours === 1 ? 'hour' : 'hours'}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* What would you like done */}
                      <div>
                        <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">What would you like done?</h3>
                        <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                          For hourly services, please list what you would like done in the comments section. Cleaners will 
                          only work for the allotted time. If 2 cleaners attend then they will split the labour hours booked 
                          between them. You can approve additional time on the day if needed.
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                          There are certain items that we do not clean or guarantee due to health and safety risks, 
                          liability and complexity. You can familiarize yourself with the list of{" "}
                          <Link to="/faq" className="text-primary hover:underline">Service Exclusions</Link>
                        </p>
                        <Textarea
                          placeholder="dusting, vacuum carpets, sweep & mop floors, etc"
                          value={additionalInfo.notes}
                          onChange={(e) => setAdditionalInfo({...additionalInfo, notes: e.target.value})}
                          className="min-h-[120px]"
                        />
                      </div>
                    </div>
                  )}

                  {/* What's included accordion */}
                  {selectedService && (
                    <div className="mb-8">
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="whats-included" className="border rounded-lg px-4">
                          <AccordionTrigger className="text-primary hover:no-underline">
                            What's included
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-4 pt-2">
                              <div className="flex items-start gap-3">
                                <img src="/lovable-uploads/46bd0414-e98c-4f13-9adf-6edb2dad264f.png" alt="Bedrooms" className="w-12 h-12 mt-1" loading="lazy" decoding="async" />
                                <div>
                                  <h4 className="font-medium">Bedrooms & Living Areas</h4>
                                  <p className="text-sm text-gray-600">Tidy up bedrooms, make beds, dust and wipe surfaces, clean mirrors and floors</p>
                                </div>
                              </div>
                              
                              <div className="flex items-start gap-3">
                                <img src="/lovable-uploads/177ce7eb-66ca-4077-b4ad-b885a7f2c6b1.png" alt="Kitchen" className="w-12 h-12 mt-1" loading="lazy" decoding="async" />
                                <div>
                                  <h4 className="font-medium">Kitchen</h4>
                                  <p className="text-sm text-gray-600">Full kitchen clean, including sink, stove, countertops, splash-back, outside of appliances, inside microwave, floors, and stacking dishwasher</p>
                                </div>
                              </div>
                              
                              <div className="flex items-start gap-3">
                                <img src="/lovable-uploads/5f6fde4d-07c0-4540-9443-d1eafe15df2a.png" alt="Bathrooms" className="w-12 h-12 mt-1" loading="lazy" decoding="async" />
                                <div>
                                  <h4 className="font-medium">Bathrooms & Laundry</h4>
                                  <p className="text-sm text-gray-600">Thorough clean of bathrooms, including toilet, sink, shower, bath, taps, mirrors, countertops, and tiles</p>
                                </div>
                              </div>
                              
                              <div className="flex items-start gap-3">
                                <img src="/lovable-uploads/76b18715-b3e4-45e3-ac4a-f2c3db3ae095.png" alt="All Rooms" className="w-12 h-12 mt-1" loading="lazy" decoding="async" />
                                <div>
                                  <h4 className="font-medium">All Rooms</h4>
                                  <p className="text-sm text-gray-600">All areas tidied up, floors swept, vacuumed and/or mopped. Rubbish placed in outdoor bins and bin liner replaced</p>
                                </div>
                              </div>
                              
                              <div className="flex items-start gap-3">
                                <img src="/lovable-uploads/9b5787f1-366f-460f-9524-850258d3a0ec.png" alt="Deep Clean" className="w-12 h-12 mt-1" loading="lazy" decoding="async" />
                                <div>
                                  <h4 className="font-medium">Deep Clean</h4>
                                  <p className="text-sm text-gray-600">Additional time to tackle built-up dirt, dust, grime, and mould. See FAQ page for details</p>
                                </div>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  )}

                  {/* Next Button */}
                  <Button 
                    onClick={handleNext}
                    className="w-full bg-primary text-white hover:bg-primary/90 font-semibold text-lg py-3 mb-8"
                  >
                    Next
                  </Button>

                  {/* Testimonials Section */}
                  <Card className="bg-white shadow-sm">
                    <CardContent className="p-6">
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="testimonials" className="border-none">
                          <AccordionTrigger 
                            onClick={() => setShowTestimonials(!showTestimonials)}
                            className="text-primary hover:no-underline text-base font-semibold py-2"
                          >
                            See Testimonials
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-4 pt-2">
                              {testimonials.map((testimonial, index) => (
                                <div key={index} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0">
                                  <div className="flex items-center justify-between mb-2">
                                    <div>
                                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                                      <p className="text-sm text-gray-600">{testimonial.suburb}</p>
                                    </div>
                                    <div className="flex text-primary">
                                      {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-current" />
                                      ))}
                                    </div>
                                  </div>
                                  <p className="text-sm text-gray-700 leading-relaxed">{testimonial.text}</p>
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </CardContent>
                  </Card>
                </>
              )}

              {currentStep === 2 && (
                <>
                  {/* Step 2 Header */}
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <Badge variant="default" className="mr-3 bg-primary text-white whitespace-nowrap">Step 2</Badge>
                      <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-2 sm:mb-0">Customise your service</h2>
                    </div>
                    {selectedService === "Deep Clean" ? (
                      <>
                        <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                          Customise your service by adding optional extras to your booking.
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                          <span className="text-gray-600">Click to see our</span> <Link to="/faq" className="text-primary hover:underline">Checklist & Optional Extras</Link>
                        </p>
                      </>
                    ) : selectedService === "End of Lease/Bond Clean" ? (
                      <>
                        <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                          Customise your bond clean by adding optional extras and only pay for what you need. The bond cleaning package already includes your oven, rangehood, window interiors, cupboard interiors & more.
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                          <span className="text-gray-600">Click to see our</span> <Link to="/faq" className="text-primary hover:underline">Checklist & Optional Extras</Link>
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm sm:text-base text-gray-600 mb-2 leading-relaxed">
                          Select the optional extras you wish to add to your booking.
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 mb-2 leading-relaxed">
                          For homes not cleaned for 30 days and for first visits we <span className="font-bold text-primary">HIGHLY</span> recommend adding the "Deep/Initial Clean", it will need to be applied to the initial service and not all subsequent services.
                        </p>
                        <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                          <span className="text-gray-600">Click to see our</span> <Link to="/faq" className="text-primary hover:underline">Checklist & Optional Extras</Link>
                        </p>
                      </>
                    )}
                  </div>

                  {/* Optional Extras */}
                  <div className="mb-8">
                    <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">What extra options do you wish to add?</h3>
                    {selectedService === "End of Lease/Bond Clean" ? (
                      <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                        Do you need any of the options below? Customise your service by adding optional extras and only pay for the ones you need.
                      </p>
                    ) : (
                      <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                        Changing of bedsheets & cleaning a balcony/deck/patio will be added to all future bookings but the other extras will only be applied to your 1st service if you book a weekly or fortnightly clean.
                      </p>
                    )}
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {extrasOptions.map((extra) => (
<div
  key={extra.id}
  className={`relative p-4 rounded-lg border-2 transition-all text-center h-32 flex flex-col justify-center cursor-pointer ${
    selectedExtras.includes(extra.id)
      ? 'border-primary bg-primary text-white'
      : 'border-gray-200 hover:border-gray-300'
  }`}
  onClick={() => toggleExtra(extra.id)}
>
  {/* ─── Info icon ─────────────────────────────────────────────────────── */}
  <Tooltip
    key={`tooltip-${extra.id}`}
    open={openTooltip === extra.id}
    onOpenChange={(open) => setOpenTooltip(open ? extra.id : null)}
  >
    <TooltipTrigger asChild>
      {/* shrink the clickable area so it doesn’t cover the + button */}
      <button
        type="button"
        className="absolute top-1.5 right-1.5 z-20 p-1 rounded-full bg-white/70 hover:bg-white focus:outline-none"
        onClick={(e) => {
          e.stopPropagation();
          setOpenTooltip(openTooltip === extra.id ? null : extra.id);
        }}
      >
        <Info
          className={`w-4 h-4 ${
            selectedExtras.includes(extra.id) ? 'text-primary' : 'text-gray-500'
          }`}
        />
      </button>
    </TooltipTrigger>

    <TooltipContent
      side="top"
      className="max-w-xs z-50 bg-white border border-gray-200 shadow-lg p-3"
      sideOffset={8}
    >
      <p className="text-sm text-gray-900">{extra.description}</p>
    </TooltipContent>
  </Tooltip>

  {/* ─── Main tile content ─────────────────────────────────────────────── */}
  <div className="flex flex-col items-center space-y-3">
    {selectedExtras.includes(extra.id) && quantityExtras.includes(extra.id) ? (
      /* moved down (mt-6) so it’s not behind the info icon */
      <div className="flex items-center space-x-2 mt-6">
        <button
          onClick={(e) => {
            e.stopPropagation();
            updateQuantity(extra.id, -1);
          }}
          className="w-7 h-7 bg-white/20 rounded flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>

        <div className="bg-white/20 px-3 py-1 rounded min-w-[35px] text-center font-medium text-sm">
          {extraQuantities[extra.id] || 0}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            updateQuantity(extra.id, 1);
          }}
          className="w-7 h-7 bg-white/20 rounded flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    ) : (
      <img
        src={extra.icon}
        alt={extra.name}
        className={`w-12 h-12 ${
          selectedExtras.includes(extra.id) ? 'brightness-0 invert' : ''
        }`}
        loading="lazy"
        decoding="async"
      />
    )}

    <span className="text-sm font-medium leading-tight">{extra.name}</span>
  </div>
</div>
                      ))}
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex gap-4">
                    <Button 
                      onClick={handleBack}
                      variant="outline"
                      className="flex-1 py-3"
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={handleNext}
                      className="flex-1 bg-primary text-white hover:bg-primary/90 font-semibold py-3"
                    >
                      Next
                    </Button>
                  </div>
                </>
              )}

              {currentStep === 3 && (
                <>
                  {/* Step 3 Header */}
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <Badge variant="default" className="mr-3 bg-primary text-white whitespace-nowrap">Step 3</Badge>
                      <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">How often?</h2>
                    </div>
                     <p className="text-sm md:text-base text-gray-600 mb-2">
                       Loyal customers get discounts on every clean (minimum 3 cleans required).
                     </p>
                     <p className="text-sm md:text-base text-gray-600">
                       Scheduling is flexible. Cancel or reschedule any time.
                     </p>
                  </div>

                  {/* Recurring Service */}
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <h3 className="text-2xl font-semibold">Recurring service</h3>
                      <Badge className="ml-3 bg-primary text-white flex items-center gap-1">
                        <Crown className="w-4 h-4" />
                        Most popular
                      </Badge>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      {[
                        { id: "weekly", name: "Weekly", discount: "20% off" },
                        { id: "fortnightly", name: "Fortnightly", discount: "15% off" },
                        { id: "monthly", name: "Monthly", discount: "10% off" }
                      ].map((frequency) => (
                        <button
                          key={frequency.id}
                          onClick={() => {
                            setSelectedFrequency(frequency.name);
                            setSelectedFrequencyError(false);
                          }}
                          className={`w-full p-4 rounded-lg border-2 transition-all flex justify-between items-center ${
                            selectedFrequency === frequency.name
                              ? "border-primary bg-primary/5"
                              : selectedFrequencyError 
                                ? "border-red-300 bg-red-50"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <span className="font-medium">{frequency.name}</span>
                          <Badge className="bg-primary text-white">{frequency.discount}</Badge>
                        </button>
                      ))}
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600 space-y-2">
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>The same cleaner/s each time</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Cleaning products & equipment supplied by our cleaners</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Automated feedback system for constant improvement</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Cancel for free up to 24hrs before each clean</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Add extras whenever you need them</span>
                      </div>
                    </div>
                  </div>

                  {/* Once-off Service */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-semibold mb-4">Once-off service</h3>
                    
                    <button
                      onClick={() => {
                        setSelectedFrequency("One Time");
                        setSelectedFrequencyError(false);
                      }}
                      className={`w-full p-4 rounded-lg border-2 transition-all ${
                        selectedFrequency === "One Time"
                          ? "border-primary bg-primary text-white"
                          : selectedFrequencyError 
                            ? "border-red-300 bg-red-50"
                            : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center">
                        <span className="font-medium">One Time</span>
                      </div>
                    </button>

                    <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600 space-y-2 mt-4">
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Try us before subscribing</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>One clean only</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>Cleaning products & equipment supplied by our cleaners</span>
                      </div>
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex gap-4">
                    <Button 
                      onClick={handleBack}
                      variant="outline"
                      className="flex-1 py-3"
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={handleNext}
                      className="flex-1 bg-primary text-white hover:bg-primary/90 font-semibold py-3"
                    >
                      Next
                    </Button>
                  </div>
                </>
              )}

              {currentStep === 4 && (
                <>
                  {/* Step 4 Header */}
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <Badge variant="default" className="mr-3 bg-primary text-white whitespace-nowrap">Step 4</Badge>
                      <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">Order details</h2>
                    </div>
                     <p className="text-sm md:text-base text-gray-600">
                       Choose a date and time you would like us to come. Scheduling is flexible. Cancel or reschedule for free up to 24 hours in advance.
                     </p>
                  </div>

                  {/* When would you like us to come? */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-semibold mb-4">When would you like us to come?</h3>
                    <p className="text-base text-gray-600 mb-6">
                      Choose a date and time you would like us to come. Scheduling is flexible. Cancel or reschedule for free up to 24 hours in advance.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {/* Date Picker */}
                        <div>
                          <Label htmlFor="date" className="text-base font-medium mb-2 block">Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className={cn(
                                  "w-full justify-start text-left font-normal",
                                  !selectedDate && "text-muted-foreground",
                                  step4ValidationErrors.date && "border-red-300 bg-red-50"
                                )}
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {selectedDate ? format(selectedDate, "PPP") : <span>Select a date</span>}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 bg-white z-50" align="start">
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={(date) => {
                                  setSelectedDate(date);
                                  setStep4ValidationErrors(prev => ({ ...prev, date: false }));
                                }}
                                initialFocus
                                className="p-3 pointer-events-auto"
                              />
                            </PopoverContent>
                          </Popover>
                        </div>

                        {/* Time Picker */}
                        <div>
                          <Label htmlFor="time" className="text-base font-medium mb-2 block">Time</Label>
                          <Select value={selectedTime} onValueChange={(value) => {
                            setSelectedTime(value);
                            setStep4ValidationErrors(prev => ({ ...prev, time: false }));
                          }}>
                            <SelectTrigger className={cn(
                              "w-full",
                              step4ValidationErrors.time && "border-red-300 bg-red-50"
                            )}>
                              <SelectValue placeholder="Click to choose time" />
                            </SelectTrigger>
                          <SelectContent className="bg-white z-50">
                            <SelectItem value="8:00am">8:00am</SelectItem>
                            <SelectItem value="8:30am">8:30am</SelectItem>
                            <SelectItem value="9:00am">9:00am</SelectItem>
                            <SelectItem value="9:30am">9:30am</SelectItem>
                            <SelectItem value="10:00am">10:00am</SelectItem>
                            <SelectItem value="10:30am">10:30am</SelectItem>
                            <SelectItem value="11:00am">11:00am</SelectItem>
                            <SelectItem value="11:30am">11:30am</SelectItem>
                            <SelectItem value="12:00pm">12:00pm</SelectItem>
                            <SelectItem value="12:30pm">12:30pm</SelectItem>
                            <SelectItem value="1:00pm">1:00pm</SelectItem>
                            <SelectItem value="1:30pm">1:30pm</SelectItem>
                            <SelectItem value="2:00pm">2:00pm</SelectItem>
                            <SelectItem value="2:30pm">2:30pm</SelectItem>
                            <SelectItem value="3:00pm">3:00pm</SelectItem>
                            <SelectItem value="3:30pm">3:30pm</SelectItem>
                            <SelectItem value="4:00pm">4:00pm</SelectItem>
                            <SelectItem value="4:30pm">4:30pm</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Flexible dropdown */}
                    <div className="mb-6">
                      <Label htmlFor="flexible" className="text-base font-medium mb-2 block">Is your preferred date and time flexible?</Label>
                      <Select value={isFlexible} onValueChange={(value) => setIsFlexible(value)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose option" />
                        </SelectTrigger>
                        <SelectContent className="bg-white z-50">
                          <SelectItem value="yes-day-time">Yes, day and time.</SelectItem>
                          <SelectItem value="yes-day-only">Yes, day only.</SelectItem>
                          <SelectItem value="yes-time-only">Yes, time only.</SelectItem>
                          <SelectItem value="no">No</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
                    <p className="text-base text-gray-600 mb-6">
                      This information will be used to contact to you and provide updates about your service.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="text-base font-medium mb-2 block">First Name</Label>
                        <Input
                          id="firstName"
                          placeholder="First Name"
                          value={contactInfo.firstName}
                          onChange={(e) => {
                            setContactInfo(prev => ({ ...prev, firstName: e.target.value }));
                            setStep4ValidationErrors(prev => ({ ...prev, firstName: false }));
                          }}
                          className={cn(step4ValidationErrors.firstName && "border-red-300 bg-red-50")}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-base font-medium mb-2 block">Last Name</Label>
                        <Input
                          id="lastName"
                          placeholder="Last Name"
                          value={contactInfo.lastName}
                          onChange={(e) => {
                            setContactInfo(prev => ({ ...prev, lastName: e.target.value }));
                            setStep4ValidationErrors(prev => ({ ...prev, lastName: false }));
                          }}
                          className={cn(step4ValidationErrors.lastName && "border-red-300 bg-red-50")}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-base font-medium mb-2 block">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Email"
                          value={contactInfo.email}
                          onChange={(e) => {
                            setContactInfo(prev => ({ ...prev, email: e.target.value }));
                            setStep4ValidationErrors(prev => ({ ...prev, email: false }));
                          }}
                          className={cn(step4ValidationErrors.email && "border-red-300 bg-red-50")}
                        />
                      </div>
                      <div>
                        <Label htmlFor="mobile" className="text-base font-medium mb-2 block">Mobile</Label>
                        <Input
                          id="mobile"
                          placeholder="Mobile"
                          value={contactInfo.mobile}
                          onChange={(e) => setContactInfo(prev => ({ ...prev, mobile: e.target.value }))}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-semibold mb-4">Address</h3>
                    <p className="text-base text-gray-600 mb-6">Where would you like us to clean?</p>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="unit" className="text-base font-medium mb-2 block">Unit (optional)</Label>
                        <Input
                          id="unit"
                          placeholder="Unit"
                          value={address.unit}
                          onChange={(e) => setAddress(prev => ({ ...prev, unit: e.target.value }))}
                        />
                      </div>
                       <div>
                         <Label htmlFor="street" className="text-base font-medium mb-2 block">Street</Label>
                         <Input
                           id="street"
                           placeholder="Street"
                           value={address.street}
                           onChange={(e) => {
                             setAddress(prev => ({ ...prev, street: e.target.value }));
                             setStep4ValidationErrors(prev => ({ ...prev, street: false }));
                           }}
                           className={cn(step4ValidationErrors.street && "border-red-300 bg-red-50")}
                         />
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div>
                           <Label htmlFor="postcode" className="text-base font-medium mb-2 block">Postcode</Label>
                           <Input
                             id="postcode"
                             placeholder="Postcode"
                             value={address.postcode}
                             onChange={(e) => {
                               setAddress(prev => ({ ...prev, postcode: e.target.value }));
                               setStep4ValidationErrors(prev => ({ ...prev, postcode: false }));
                             }}
                             className={cn(step4ValidationErrors.postcode && "border-red-300 bg-red-50")}
                           />
                         </div>
                         <div>
                           <Label htmlFor="suburb" className="text-base font-medium mb-2 block">Suburb</Label>
                           <Input
                             id="suburb"
                             placeholder="Suburb"
                             value={address.suburb}
                             onChange={(e) => {
                               setAddress(prev => ({ ...prev, suburb: e.target.value }));
                               setStep4ValidationErrors(prev => ({ ...prev, suburb: false }));
                             }}
                             className={cn(step4ValidationErrors.suburb && "border-red-300 bg-red-50")}
                           />
                         </div>
                       </div>
                       <div>
                         <Label htmlFor="state" className="text-base font-medium mb-2 block">State</Label>
                         <Select value={address.state} onValueChange={(value) => {
                           setAddress(prev => ({ ...prev, state: value }));
                           setStep4ValidationErrors(prev => ({ ...prev, state: false }));
                         }}>
                           <SelectTrigger className={cn(
                             "w-full",
                             step4ValidationErrors.state && "border-red-300 bg-red-50"
                           )}>
                             <SelectValue placeholder="Select state" />
                           </SelectTrigger>
                          <SelectContent className="bg-white z-50">
                            <SelectItem value="NSW">New South Wales</SelectItem>
                            <SelectItem value="VIC">Victoria</SelectItem>
                            <SelectItem value="QLD">Queensland</SelectItem>
                            <SelectItem value="WA">Western Australia</SelectItem>
                            <SelectItem value="SA">South Australia</SelectItem>
                            <SelectItem value="TAS">Tasmania</SelectItem>
                            <SelectItem value="ACT">Australian Capital Territory</SelectItem>
                            <SelectItem value="NT">Northern Territory</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-semibold mb-4">Additional information</h3>
                    
                    {/* How will the cleaners enter your home? */}
                    <div className="mb-6">
                      <h4 className="text-lg font-medium mb-3">How will the cleaners enter your home?</h4>
                      <RadioGroup value={additionalInfo.entry} onValueChange={(value) => setAdditionalInfo(prev => ({ ...prev, entry: value }))}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="home" id="home" />
                          <Label htmlFor="home">I will be home to let the cleaners in</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="key" id="key" />
                          <Label htmlFor="key">I will leave a key (please leave instructions below)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="building" id="building" />
                          <Label htmlFor="building">I will provide a building access code (please provide instructions below)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="other" id="other" />
                          <Label htmlFor="other">Other (please provide instructions below)</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Where can the cleaners park? */}
                    <div className="mb-6">
                      <h4 className="text-lg font-medium mb-3">Where can the cleaners park?</h4>
                      <RadioGroup value={additionalInfo.parking} onValueChange={(value) => setAdditionalInfo(prev => ({ ...prev, parking: value }))}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="driveway" id="driveway" />
                          <Label htmlFor="driveway">In my driveway</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="street" id="street" />
                          <Label htmlFor="street">Free & unrestricted street parking</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="timed" id="timed" />
                          <Label htmlFor="timed">Free but timed/metered parking (you may be charged for the time required to move the car at the end of the timed period)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="visitor" id="visitor" />
                          <Label htmlFor="visitor">Visitor parking available (please provide access info below)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="paid" id="paid" />
                          <Label htmlFor="paid">Paid parking nearby (parking fee will be added to your charge; minimum $10)</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Do you have pets? */}
                    <div className="mb-6">
                      <h4 className="text-lg font-medium mb-3">Do you have pets? (please provide information below)</h4>
                      <RadioGroup value={additionalInfo.pets} onValueChange={(value) => setAdditionalInfo(prev => ({ ...prev, pets: value }))}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="pets-yes" />
                          <Label htmlFor="pets-yes">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="pets-no" />
                          <Label htmlFor="pets-no">No</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Bond clean question */}
                    <div className="mb-6">
                      <h4 className="text-lg font-medium mb-3">If the service is a bond clean (end of lease clean), will the property be furnished during the clean?</h4>
                      <RadioGroup value={additionalInfo.bondClean} onValueChange={(value) => setAdditionalInfo(prev => ({ ...prev, bondClean: value }))}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="not-bond" id="not-bond" />
                          <Label htmlFor="not-bond">Not a Bond Clean (not applicable)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="empty" id="empty" />
                          <Label htmlFor="empty">No, the property will be completely empty as required</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="furnished" id="furnished" />
                          <Label htmlFor="furnished">Yes furnished; I acknowledge that the cleaners will need to request more time following an inspection on the day of the service</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Anything else we should know about? */}
                    <div className="mb-6">
                      <Label htmlFor="notes" className="text-lg font-medium mb-3 block">Anything else we should know about?</Label>
                      <Textarea
                        id="notes"
                        placeholder="Keys, parking, rooms that need steam cleaning, pets, additional info, etc."
                        value={additionalInfo.notes}
                        onChange={(e) => setAdditionalInfo(prev => ({ ...prev, notes: e.target.value }))}
                        className="min-h-[100px]"
                      />
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex gap-4">
                    <Button 
                      onClick={handleBack}
                      variant="outline"
                      className="flex-1 py-3"
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={handleNext}
                      className="flex-1 bg-primary text-white hover:bg-primary/90 font-semibold py-3"
                    >
                      Next
                    </Button>
                  </div>
                </>
              )}

              {currentStep === 5 && (
                <>
                  {/* Step 5 Header */}
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <Badge variant="default" className="mr-3 bg-primary text-white whitespace-nowrap">Step 5</Badge>
                      <h2 className="text-3xl font-semibold">Payment Details</h2>
                    </div>
                  </div>

                   <Elements
                    stripe={stripePromise}
                    options={{
                      mode: 'setup',
                      currency: 'aud',
                      paymentMethodCreation: 'manual',
                      appearance: {
                        theme: 'stripe'
                      }
                    }}
                  >
                     <PaymentForm
                       bookingData={{
                         service_type: selectedService,
                         bedrooms: selectedBedrooms,
                         bathrooms: selectedBathrooms,
                         laundries: selectedLaundries,
                         storeys: selectedStoreys,
                         extras: selectedExtras.map(extraId => {
                           const extra = extrasOptions.find(e => e.id === extraId);
                           const extraPrice = extrasPricing[extraId as keyof typeof extrasPricing] || 0;
                           return {
                             id: extraId,
                             name: extra?.name,
                             quantity: extraQuantities[extraId] || 1,
                             price: extraPrice
                           };
                         }),
                         frequency: selectedFrequency,
                         subtotal_cents: Math.round(pricing.subtotal * 100),
                         gst_cents: Math.round(pricing.gst * 100),
                         total_cents: pricing.totalCents,
                         discount_percentage: pricing.discountPercentage,
                         coupon_discount_percentage: couponDiscount,
                         preferred_date: selectedDate?.toISOString().split('T')[0],
                         preferred_time: selectedTime,
                         is_flexible: isFlexible !== "no",
                         first_name: contactInfo.firstName,
                         last_name: contactInfo.lastName,
                         email: contactInfo.email,
                         mobile: contactInfo.mobile,
                         unit_number: address.unit,
                         street_address: address.street,
                         suburb: address.suburb,
                         postcode: address.postcode,
                         state: address.state,
                         entry_method: additionalInfo.entry,
                         parking_info: additionalInfo.parking,
                         pets_info: additionalInfo.pets,
                         bond_clean_info: additionalInfo.bondClean,
                         special_notes: additionalInfo.notes
                       }}
                         onSuccess={(data?: any) => {
                           toast({
                             title: "Payment Successful!",
                             description: "Your booking has been confirmed.",
                           });
                           const bookingId = data?.booking_id;
                           if (bookingId) {
                             navigate(`/booking-success?booking_id=${bookingId}`);
                           } else {
                             navigate('/booking-success');
                           }
                         }}
                       onError={(error) => {
                         toast({
                           title: "Payment Error",
                           description: error,
                           variant: "destructive",
                         });
                       }}
                       onBack={() => setCurrentStep(4)}
                       onCouponApply={handleCouponApply}
                     />
                  </Elements>
                </>
              )}
            </div>
          </div>

          {/* Quote Summary and Testimonials Sidebar - Desktop Only */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            {/* Quote Summary */}
            <div className="sticky top-8">
              <Card className="bg-primary text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Quote Summary</h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span>Service</span>
                      <div className="text-right">
                        <div>{selectedService || "Not selected"}</div>
                        {selectedService && <div>$ {pricing.servicePrice.toFixed(2)}</div>}
                      </div>
                    </div>
                    
                    {/* For Hourly Clean, show number of hours */}
                    {selectedService === "Hourly Clean" && selectedBedrooms && (
                      <div className="flex justify-between text-sm">
                        <span>Hours</span>
                        <span className="font-medium">{selectedBedrooms} hours</span>
                      </div>
                    )}
                    
                    {/* For non-hourly services, show home size details */}
                    {selectedService && selectedService !== "Hourly Clean" && (selectedBedrooms || selectedBathrooms || selectedLaundries !== null || selectedStoreys) && (
                      <div className="flex justify-between text-sm">
                        <span>Home size</span>
                        <div className="text-right">
                          {selectedBedrooms && <div>{selectedBedrooms} Bedroom Home</div>}
                          {selectedBathrooms && <div>{selectedBathrooms} Bathrooms</div>}
                          {selectedLaundries !== null && <div>{selectedLaundries} Laundry room/cupboard</div>}
                          {selectedStoreys && <div>{selectedStoreys} Storey/Levels</div>}
                        </div>
                      </div>
                    )}

                    {/* Selected Extras with individual pricing */}
                    {selectedExtras.length > 0 && (
                      <>
                        <div className="flex justify-between text-sm">
                          <span>Extras</span>
                          <span></span>
                        </div>
                        {selectedExtras.map((extraId) => {
                          const extra = extrasOptions.find(e => e.id === extraId);
                          const quantity = extraQuantities[extraId] || 1;
                          const extraPrice = extrasPricing[extraId as keyof typeof extrasPricing] || 0;
                          const totalExtraPrice = extraPrice * quantity;
                          
                          // Create a shorter display name
                          let displayName = extra?.name || '';
                          if (quantity > 1 && quantityExtras.includes(extraId)) {
                            displayName = `${quantity} ${displayName}`;
                          } else if (quantity > 1) {
                            displayName = `${quantity} ${displayName}`;
                          }
                          
                          return (
                            <div key={extraId} className="flex justify-between text-sm pl-4">
                              <span className="text-xs opacity-90 truncate max-w-[200px]">
                                {displayName}
                              </span>
                              <span className="text-xs">$ {totalExtraPrice.toFixed(2)}</span>
                            </div>
                          );
                        })}
                      </>
                    )}

                    {/* Selected Frequency */}
                    {selectedFrequency && (
                      <div className="flex justify-between text-sm">
                        <span>Frequency</span>
                        <div className="text-right">
                          <div>{selectedFrequency}</div>
                          {selectedFrequency === "Weekly" && <div className="text-yellow-300 font-medium">20% discount</div>}
                          {selectedFrequency === "Fortnightly" && <div className="text-yellow-300 font-medium">15% discount</div>}
                          {selectedFrequency === "Monthly" && <div className="text-yellow-300 font-medium">10% discount</div>}
                        </div>
                      </div>
                    )}
                  </div>

                   <div className="border-t border-white/20 pt-4 space-y-2">
                     {pricing.discountAmount > 0 && (
                       <div className="flex justify-between text-sm text-yellow-300">
                         <span>Discount ({pricing.discountPercentage}% off)</span>
                         <span>-$ {pricing.discountAmount.toFixed(2)}</span>
                       </div>
                     )}
                     {pricing.couponDiscountAmount > 0 && (
                       <div className="flex justify-between text-sm text-yellow-300">
                         <span>Coupon Discount ({couponDiscount}% off)</span>
                         <span>-$ {pricing.couponDiscountAmount.toFixed(2)}</span>
                       </div>
                     )}
                     <div className="flex justify-between text-sm border-t border-white/20 pt-2">
                       <span>Subtotal</span>
                       <span>$ {pricing.subtotal.toFixed(2)}</span>
                     </div>
                     <div className="flex justify-between text-sm">
                       <span>GST</span>
                       <span>$ {pricing.gst.toFixed(2)}</span>
                     </div>
                     <div className="flex justify-between font-bold text-lg border-t border-white/20 pt-2">
                       <span>Total Price</span>
                       <span>$ {pricing.total.toFixed(2)}</span>
                     </div>
                   </div>
                </CardContent>
              </Card>
            </div>
          </div>

          </div>
        </div>
      </div>
      <Footer />
    </TooltipProvider>
  );
};

export default BookingQuote;
