import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Mail, Phone, Calendar } from "lucide-react";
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
                  Thanks! We received your message
                </h1>
                <p className="text-lg text-gray-600">
                  A friendly expert will be in touch within 24 hours, please keep an eye out for a call :)
                </p>
              </div>


              <div className="flex justify-center gap-3">
                <Button variant="secondary" asChild>
                  <Link to="/">Return Home</Link>
                </Button>
                <Button asChild>
                  <Link to="/#contact">Send another enquiry</Link>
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


