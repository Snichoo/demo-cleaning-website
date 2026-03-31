import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Phone } from "lucide-react";
import Header from "@/components/Header";

const QuoteSubmitted = () => {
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
                  Your Clean Has Been Booked!
                </h1>
                <p className="text-lg text-gray-600">
                  A friendly expert will be in touch very shortly to confirm the details with you.
                </p>
              </div>

              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-base font-medium text-gray-800 mb-3">
                  Want to talk sooner?
                </p>
                <Button asChild>
                  <a href="tel:0410043321" className="inline-flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call Us Now - 0410 043 321
                  </a>
                </Button>
              </div>

              <div className="flex justify-center">
                <Button variant="secondary" asChild>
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

export default QuoteSubmitted;


