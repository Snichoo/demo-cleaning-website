import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

interface FormData {
  serviceType: string;
  bedrooms: string;
  bathrooms: string;
  laundry: string;
  levels: string;
}

const serviceTypeMap: Record<string, string> = {
  general: "General Clean",
  deep: "Deep Clean",
  endOfLease: "End of Lease/Bond Clean",
};

const HeroQuoteForm = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    serviceType: "",
    bedrooms: "",
    bathrooms: "",
    laundry: "",
    levels: "",
  });

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    const missing: string[] = [];
    if (!formData.serviceType) missing.push("Type of Service");
    if (!formData.bedrooms) missing.push("Bedrooms");
    if (!formData.bathrooms) missing.push("Bathrooms");
    if (!formData.laundry) missing.push("Laundries");
    if (!formData.levels) missing.push("Levels");

    if (missing.length) {
      toast({
        title: "Missing required fields",
        description: `Please complete: ${missing.join(", ")}`,
        variant: "destructive",
      });
      return;
    }

    navigate("/booking", {
      state: {
        prefill: {
          selectedService: serviceTypeMap[formData.serviceType] || "",
          selectedBedrooms: parseInt(formData.bedrooms, 10),
          selectedBathrooms: parseInt(formData.bathrooms, 10),
          selectedLaundries: parseInt(formData.laundry, 10),
          selectedStoreys: parseInt(formData.levels, 10),
        },
      },
    });
  };

  return (
    <div className="w-full max-w-xl lg:max-w-2xl mx-auto">
      <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0">
        <CardContent className="p-4 sm:p-6 lg:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-center">Get Instant Quote</h2>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="serviceType" className="flex items-center gap-2">
                Type of Service
              </Label>
              <Select value={formData.serviceType} onValueChange={(value) => updateFormData("serviceType", value)}>
                <SelectTrigger id="serviceType">
                  <SelectValue placeholder="Select service type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Home Cleaning</SelectItem>
                  <SelectItem value="deep">Deep Cleaning</SelectItem>
                  <SelectItem value="endOfLease">End of Lease Cleaning</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Select value={formData.bedrooms} onValueChange={(value) => updateFormData("bedrooms", value)}>
                  <SelectTrigger id="bedrooms">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="4">4</SelectItem>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="6">6+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Select value={formData.bathrooms} onValueChange={(value) => updateFormData("bathrooms", value)}>
                  <SelectTrigger id="bathrooms">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="4">4</SelectItem>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="6">6+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="laundry">Laundries</Label>
                <Select value={formData.laundry} onValueChange={(value) => updateFormData("laundry", value)}>
                  <SelectTrigger id="laundry">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0</SelectItem>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="levels">Levels</Label>
                <Select value={formData.levels} onValueChange={(value) => updateFormData("levels", value)}>
                  <SelectTrigger id="levels">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Button
              type="button"
              onClick={handleNext}
              className="w-full bg-accent hover:bg-accent/90 text-black px-6 py-5 text-base sm:text-lg font-semibold"
            >
              Next
            </Button>
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="flex items-center space-x-1 mb-2">
              <span className="ml-2 font-semibold">5.0</span>
            </div>
            <p className="text-sm text-muted-foreground italic">
              "Our home has never looked better. The team was so efficient and paid attention to every detail. We'll definitely be booking with TidyStar again!" — <strong>Chloe R. </strong>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HeroQuoteForm;
