import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
 

interface FormData {
  // Step 1
  serviceType: string;
  bedrooms: string;
  bathrooms: string;
  laundry: string;
  levels: string;
  
  // Step 2 - Add-ons
  insideOven: boolean;
  rangeHood: boolean;
  interiorWindow: boolean;
  exteriorWindows: boolean;
  insideCupboards: boolean;
  slidingGlassDoors: boolean;
  carpetSteamClean: boolean;
  insideFridge: boolean;
  blindsShutters: boolean;
  smallBalcony: boolean;
  largeBalcony: boolean;
  wallsSpotClean: boolean;
  wallWashing: boolean;
  
  // Step 3 - Contact
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  
  // Step 4 - Scheduling
  preferredCallTime: string;
  serviceDate: string;
  suburb: string;
  additionalInfo: string;
}

const HeroQuoteForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [successMessage, setSuccessMessage] = useState<string>("");
  const navigate = useNavigate();
  
  const getInitialFormData = (): FormData => ({
    // Step 1
    serviceType: "",
    bedrooms: "",
    bathrooms: "",
    laundry: "",
    levels: "",
    
    // Step 2 - Add-ons
    insideOven: false,
    rangeHood: false,
    interiorWindow: false,
    exteriorWindows: false,
    insideCupboards: false,
    slidingGlassDoors: false,
    carpetSteamClean: false,
    insideFridge: false,
    blindsShutters: false,
    smallBalcony: false,
    largeBalcony: false,
    wallsSpotClean: false,
    wallWashing: false,
    
    // Step 3 - Contact
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    
    // Step 4 - Scheduling
    preferredCallTime: "",
    serviceDate: "",
    suburb: "",
    additionalInfo: ""
  });

  const [formData, setFormData] = useState<FormData>(getInitialFormData());
  const needsPropertyDetails = formData.serviceType === "endOfLease";
  const isCommercialOrPressure =
    formData.serviceType === "commercial" || formData.serviceType === "highPressure";

  const progressPercentage = (currentStep / 4) * 100;

  const handleNext = () => {
    // Validate current step before proceeding
    if (currentStep === 1) {
      const missing: string[] = [];
      if (!formData.serviceType) missing.push('Type of Service');
      if (needsPropertyDetails) {
        if (!formData.bedrooms) missing.push('Bedrooms');
        if (!formData.bathrooms) missing.push('Bathrooms');
        if (!formData.laundry) missing.push('Laundries');
        if (!formData.levels) missing.push('Levels');
      }
      
      if (missing.length) {
        toast({
          title: "Missing required fields",
          description: `Please complete: ${missing.join(', ')}`,
          variant: "destructive"
        });
        return;
      }
    } else if (currentStep === 3) {
      const missing: string[] = [];
      if (!formData.firstName) missing.push('First Name');
      if (!formData.lastName) missing.push('Last Name');
      if (!formData.email) missing.push('Email');
      if (!formData.mobile) missing.push('Mobile number');
      if (missing.length) {
        toast({
          title: "Missing contact details",
          description: `Please complete: ${missing.join(', ')}`,
          variant: "destructive"
        });
        return;
      }
    }
    
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setFormData(getInitialFormData());
    setCurrentStep(1);
    setSuccessMessage("");
  };

  const handleSubmit = async () => {
    // Validate final step
    if (!formData.serviceDate || !formData.suburb) {
      toast({
        title: "Required Fields",
        description: "Please fill in service date and suburb",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Message sent",
          description: "Thanks! We'll be in touch shortly.",
        });
        navigate("/quote-submitted");
      } else {
        throw new Error('Failed to submit quote');
      }
    } catch (error) {
      console.error('Error submitting quote:', error);
      toast({
        title: "Submission Error",
        description: "There was an error submitting your quote. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="w-full max-w-xl lg:max-w-2xl mx-auto">
      <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0">
        <CardContent className="p-4 sm:p-6 lg:p-8">
          {successMessage && (
            <div className="py-10 text-center">
              <h3 className="text-2xl font-bold mb-2">Message sent</h3>
              <p className="text-muted-foreground mb-6">Thanks! We'll contact you soon with your personalised quote.</p>
              <Button type="button" onClick={handleReset} className="bg-accent hover:bg-accent/90 text-white px-6 py-5 text-base sm:text-lg font-semibold">
                Go back
              </Button>
            </div>
          )}
          <div className={successMessage ? "hidden" : ""}>
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-center mb-4">Get Instant Quote</h2>
            <div className="text-center text-muted-foreground mb-4">
              Step {currentStep} of 4
            </div>
            <Progress value={progressPercentage} className="mb-6" />
          </div>

          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="serviceType" className="flex items-center gap-2">
                  Type of Service
                </Label>
                <Select value={formData.serviceType} onValueChange={(value) => updateFormData('serviceType', value)}>
                  <SelectTrigger id="serviceType">
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="commercial">Commercial Cleaning</SelectItem>
                    <SelectItem value="highPressure">High Pressure Cleaning</SelectItem>
                    <SelectItem value="endOfLease">End of Lease Cleaning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {needsPropertyDetails ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="bedrooms" className="flex items-center gap-2">
                        Bedrooms
                      </Label>
                      <Select value={formData.bedrooms} onValueChange={(value) => updateFormData('bedrooms', value)}>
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
                      <Label htmlFor="bathrooms" className="flex items-center gap-2">
                        Bathrooms
                      </Label>
                      <Select value={formData.bathrooms} onValueChange={(value) => updateFormData('bathrooms', value)}>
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
                      <Label htmlFor="laundry" className="flex items-center gap-2">
                        Laundries
                      </Label>
                      <Select value={formData.laundry} onValueChange={(value) => updateFormData('laundry', value)}>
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
                      <Label htmlFor="levels" className="flex items-center gap-2">
                        Levels
                      </Label>
                      <Select value={formData.levels} onValueChange={(value) => updateFormData('levels', value)}>
                        <SelectTrigger id="levels">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">0</SelectItem>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="3">3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </>
              ) : (
                <div className="hidden" />
              )}

              {/* Removed Living Areas per request */}
            </div>
          )}

          {/* Step 2: Add-ons */}
          {currentStep === 2 && (
            <>
              {isCommercialOrPressure ? (
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg mb-2">Job Details</h3>
                  <p className="text-sm text-muted-foreground">
                    Tell us about your site/surfaces and what you need done. This helps us quote accurately.
                  </p>
                  <div>
                    <Label htmlFor="additionalInfo">Details</Label>
                    <Textarea
                      id="additionalInfo"
                      value={formData.additionalInfo}
                      onChange={(e) => updateFormData("additionalInfo", e.target.value)}
                      placeholder="e.g. office size, frequency, access times; or driveway/patio size, stains, areas to avoid..."
                      rows={5}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    Optional Add-ons
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                        Kitchen
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="insideOven" 
                          checked={formData.insideOven}
                          onCheckedChange={(checked) => updateFormData('insideOven', checked)}
                        />
                        <Label htmlFor="insideOven" className="text-sm font-normal cursor-pointer">Inside Oven</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="rangeHood" 
                          checked={formData.rangeHood}
                          onCheckedChange={(checked) => updateFormData('rangeHood', checked)}
                        />
                        <Label htmlFor="rangeHood" className="text-sm font-normal cursor-pointer">Range Hood</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="interiorWindow" 
                          checked={formData.interiorWindow}
                          onCheckedChange={(checked) => updateFormData('interiorWindow', checked)}
                        />
                        <Label htmlFor="interiorWindow" className="text-sm font-normal cursor-pointer">Interior Window</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="exteriorWindows" 
                          checked={formData.exteriorWindows}
                          onCheckedChange={(checked) => updateFormData('exteriorWindows', checked)}
                        />
                        <Label htmlFor="exteriorWindows" className="text-sm font-normal cursor-pointer">Exterior Windows</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="insideFridge" 
                          checked={formData.insideFridge}
                          onCheckedChange={(checked) => updateFormData('insideFridge', checked)}
                        />
                        <Label htmlFor="insideFridge" className="text-sm font-normal cursor-pointer">Inside Fridge</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="insideCupboards" 
                          checked={formData.insideCupboards}
                          onCheckedChange={(checked) => updateFormData('insideCupboards', checked)}
                        />
                        <Label htmlFor="insideCupboards" className="text-sm font-normal cursor-pointer">Inside Cupboards</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="slidingGlassDoors" 
                          checked={formData.slidingGlassDoors}
                          onCheckedChange={(checked) => updateFormData('slidingGlassDoors', checked)}
                        />
                        <Label htmlFor="slidingGlassDoors" className="text-sm font-normal cursor-pointer">Sliding Glass Doors</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="carpetSteamClean" 
                          checked={formData.carpetSteamClean}
                          onCheckedChange={(checked) => updateFormData('carpetSteamClean', checked)}
                        />
                        <Label htmlFor="carpetSteamClean" className="text-sm font-normal cursor-pointer">Carpet Steam Clean</Label>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Extras</div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="blindsShutters" 
                          checked={formData.blindsShutters}
                          onCheckedChange={(checked) => updateFormData('blindsShutters', checked)}
                        />
                        <Label htmlFor="blindsShutters" className="text-sm font-normal cursor-pointer">Blinds/ Shutters</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="smallBalcony" 
                          checked={formData.smallBalcony}
                          onCheckedChange={(checked) => updateFormData('smallBalcony', checked)}
                        />
                        <Label htmlFor="smallBalcony" className="text-sm font-normal cursor-pointer">Small Balcony</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="largeBalcony" 
                          checked={formData.largeBalcony}
                          onCheckedChange={(checked) => updateFormData('largeBalcony', checked)}
                        />
                        <Label htmlFor="largeBalcony" className="text-sm font-normal cursor-pointer">Large Balcony</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="wallsSpotClean" 
                          checked={formData.wallsSpotClean}
                          onCheckedChange={(checked) => updateFormData('wallsSpotClean', checked)}
                        />
                        <Label htmlFor="wallsSpotClean" className="text-sm font-normal cursor-pointer">Walls Spot Clean</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="wallWashing" 
                          checked={formData.wallWashing}
                          onCheckedChange={(checked) => updateFormData('wallWashing', checked)}
                        />
                        <Label htmlFor="wallWashing" className="text-sm font-normal cursor-pointer">Wall Washing</Label>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Step 3: Contact Information */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input 
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => updateFormData('firstName', e.target.value)}
                    placeholder="First Name"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input 
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => updateFormData('lastName', e.target.value)}
                    placeholder="Last Name"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  placeholder="Email"
                />
              </div>
              
              <div>
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input 
                  id="mobile"
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => updateFormData('mobile', e.target.value)}
                  placeholder="Mobile number"
                />
              </div>
            </div>
          )}

          {/* Step 4: Scheduling */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="preferredCallTime">Preferred Call Time</Label>
                <Select value={formData.preferredCallTime} onValueChange={(value) => updateFormData('preferredCallTime', value)}>
                  <SelectTrigger id="preferredCallTime">
                    <SelectValue placeholder="Select preferred call time" />
                  </SelectTrigger>
                  <SelectContent>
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="serviceDate">
                    How soon do you need this service? <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.serviceDate} onValueChange={(value) => updateFormData('serviceDate', value)}>
                    <SelectTrigger id="serviceDate">
                      <SelectValue placeholder="Service Date" />
                    </SelectTrigger>
                  <SelectContent>
                      <SelectItem value="1-7days">Within 1-7 days</SelectItem>
                      <SelectItem value="1-2weeks">Within 1-2 weeks</SelectItem>
                      <SelectItem value="2-3weeks">Within 2-3 weeks</SelectItem>
                      <SelectItem value="3-4weeks">Within 3-4 weeks</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="suburb">
                    What suburb do you need this service? <span className="text-red-500">*</span>
                  </Label>
                  <Input 
                    id="suburb"
                    type="text"
                    value={formData.suburb}
                    onChange={(e) => updateFormData('suburb', e.target.value)}
                    placeholder="Suburb Name"
                  />
                </div>
              </div>

              {!isCommercialOrPressure && (
                <div>
                  <Label htmlFor="additionalInfo">Is there anything you would like to ask or tell us?</Label>
                  <Textarea 
                    id="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={(e) => updateFormData('additionalInfo', e.target.value)}
                    placeholder="Additional information (optional)"
                    rows={4}
                  />
                </div>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <Button 
                type="button"
                variant="outline" 
                onClick={handlePrevious}
                className="flex items-center justify-center min-w-[100px]"
              >
                Previous
              </Button>
            )}
            
            {currentStep < 4 ? (
              <Button 
                type="button"
                onClick={handleNext}
                className="bg-accent hover:bg-accent/90 text-white px-6 py-5 text-base sm:text-lg font-semibold flex-1"
              >
                Next
              </Button>
            ) : (
              <Button 
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-accent hover:bg-accent/90 text-white px-6 py-5 text-base sm:text-lg font-semibold flex-1"
              >
                {isSubmitting ? "Submitting..." : "SUBMIT"}
              </Button>
            )}
          </div>

          {/* Review Section */}
          <div className="mt-6 pt-6 border-t">
            <div className="flex items-center space-x-1 mb-2">
              <span className="ml-2 font-semibold">5.0</span>
            </div>
            <p className="text-sm text-muted-foreground italic">
              "Our home has never looked better. The team was so efficient and paid attention to every detail. We'll definitely be booking with Clean2Go again!" — <strong>Chloe R. </strong>
            </p>
          </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HeroQuoteForm;
