import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Calendar, Clock, MapPin, Mail } from "lucide-react";
import Header from "@/components/Header";
import { trackPurchase } from "@/lib/facebook-conversions";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('booking_id');

  useEffect(() => {
    // Track Facebook Purchase event when page loads
    trackPurchase({
      currency: 'AUD'
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24 lg:pt-28">
      <div className="bg-white shadow-sm">
        <Header />
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="mb-6">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Payment Successful!
                </h1>
                <p className="text-lg text-gray-600">
                  Thank you for booking with Tidy Star Cleaning (TidyStar Cleaning) - Sydney's premier cleaning service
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
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;