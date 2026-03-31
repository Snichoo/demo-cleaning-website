import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

interface FormData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  serviceDate: string;
  preferredCallTime: string;
}

const HeroQuoteForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    serviceDate: "",
    preferredCallTime: "",
  });

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const missing: string[] = [];
    if (!formData.name) missing.push("Name");
    if (!formData.email) missing.push("Email");
    if (!formData.phone) missing.push("Phone");
    if (!formData.serviceType) missing.push("Service");

    if (missing.length) {
      toast({
        title: "Missing required fields",
        description: `Please complete: ${missing.join(", ")}`,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/send-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.name,
          email: formData.email,
          mobile: formData.phone,
          serviceType: formData.serviceType,
          serviceDate: formData.serviceDate,
          preferredCallTime: formData.preferredCallTime,
        }),
      });

      if (response.ok) {
        toast({
          title: "Message sent",
          description: "Thanks! We'll be in touch shortly.",
        });
        navigate("/quote-submitted");
      } else {
        throw new Error("Failed to submit quote");
      }
    } catch (error) {
      console.error("Error submitting quote:", error);
      toast({
        title: "Submission Error",
        description: "There was an error submitting your quote. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0">
        <CardContent className="p-5 sm:p-6 lg:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">Get Instant Quote</h2>

          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => updateFormData("name", e.target.value)}
                placeholder="Your name"
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData("email", e.target.value)}
                placeholder="Your email"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => updateFormData("phone", e.target.value)}
                placeholder="Your phone number"
              />
            </div>

            <div>
              <Label htmlFor="serviceType">Service</Label>
              <Select value={formData.serviceType} onValueChange={(value) => updateFormData("serviceType", value)}>
                <SelectTrigger id="serviceType">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent className="z-[300]">
                  <SelectItem value="general">General Home Cleaning</SelectItem>
                  <SelectItem value="deep">Deep Cleaning</SelectItem>
                  <SelectItem value="endOfLease">End of Lease Cleaning</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="serviceDate">Date for Service</Label>
              <Input
                id="serviceDate"
                type="date"
                value={formData.serviceDate}
                onChange={(e) => updateFormData("serviceDate", e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div>
              <Label htmlFor="preferredCallTime">Preferred Call Time</Label>
              <Select value={formData.preferredCallTime} onValueChange={(value) => updateFormData("preferredCallTime", value)}>
                <SelectTrigger id="preferredCallTime">
                  <SelectValue placeholder="Select preferred time" />
                </SelectTrigger>
                <SelectContent className="z-[300]">
                  <SelectItem value="9-10">9am - 10am</SelectItem>
                  <SelectItem value="10-11">10am - 11am</SelectItem>
                  <SelectItem value="11-12">11am - 12pm</SelectItem>
                  <SelectItem value="12-13">12pm - 1pm</SelectItem>
                  <SelectItem value="13-14">1pm - 2pm</SelectItem>
                  <SelectItem value="14-15">2pm - 3pm</SelectItem>
                  <SelectItem value="15-16">3pm - 4pm</SelectItem>
                  <SelectItem value="16-17">4pm - 5pm</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full bg-accent hover:bg-accent/90 text-white px-6 py-5 text-base sm:text-lg font-semibold"
            >
              {isSubmitting ? "Submitting..." : "Get Instant Quote"}
            </Button>
          </div>

          {/* Review by Chloe */}
          <div className="mt-6 pt-5 border-t">
            <div className="flex items-center space-x-1 mb-2">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="ml-2 font-semibold text-sm">5.0</span>
            </div>
            <p className="text-sm text-muted-foreground italic">
              "Our home has never looked better. The team was so efficient and paid attention to every detail. We'll definitely be booking with TidyStar again!" - <strong>Chloe R.</strong>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HeroQuoteForm;
