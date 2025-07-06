import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Home, Building, Briefcase, Clock, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const BookingQuote = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState("end-lease");
  const [bedrooms, setBedrooms] = useState("2");
  const [bathrooms, setBathrooms] = useState("2");
  const [storeys, setStoreys] = useState("2");
  const [laundries, setLaundries] = useState("1");

  const steps = [
    { number: 1, title: "General information", active: true },
    { number: 2, title: "Property details", active: false },
    { number: 3, title: "Additional services", active: false },
    { number: 4, title: "Booking confirmation", active: false },
  ];

  const serviceTypes = [
    {
      id: "general",
      title: "General Clean",
      icon: <Home className="w-8 h-8" />,
      description: "Best suited for weekly or fortnightly services"
    },
    {
      id: "deep",
      title: "Deep Clean", 
      icon: <Building className="w-8 h-8" />,
      description: "More thorough cleaning service"
    },
    {
      id: "end-lease",
      title: "End of Lease/Bond Clean",
      icon: <CheckCircle2 className="w-8 h-8" />,
      description: "Designed for people moving out of or into a property",
      featured: true
    },
    {
      id: "hourly",
      title: "Hourly Clean",
      icon: <Clock className="w-8 h-8" />,
      description: "Best for partial cleaning services"
    }
  ];

  const specialServices = [
    {
      id: "ndis",
      title: "NDIS Cleaning",
      icon: <Home className="w-6 h-6" />
    },
    {
      id: "office",
      title: "Office Cleaning",
      icon: <Briefcase className="w-6 h-6" />
    },
    {
      id: "commercial",
      title: "Commercial Cleaning",
      icon: <Building className="w-6 h-6" />
    }
  ];

  const numberOptions = ["0", "1", "2", "3", "4", "5", "6+"];

  const calculatePrice = () => {
    const basePrice = selectedService === "end-lease" ? 488 : 
                     selectedService === "deep" ? 380 :
                     selectedService === "general" ? 280 : 220;
    
    const bedroomCount = parseInt(bedrooms) || 0;
    const bathroomCount = parseInt(bathrooms) || 0;
    const additionalRooms = Math.max(0, bedroomCount - 2) * 50 + Math.max(0, bathroomCount - 1) * 30;
    
    return basePrice + additionalRooms;
  };

  const totalPrice = calculatePrice();
  const gst = Math.round(totalPrice * 0.1);
  const subtotal = totalPrice - gst;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-primary hover:text-primary/80">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-2xl font-bold">⭐ TidyStar Cleaning</span>
          </Link>
          <div className="text-sm text-muted-foreground">
            Having trouble? Call us on{" "}
            <a href="tel:1300245417" className="text-primary hover:underline font-medium">
              1300 245 417
            </a>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Page Title */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-4">
                Create a quote & complete your booking
              </h1>
              <p className="text-muted-foreground">
                Complete steps 1 & 2 to create a quote. Then complete steps 3 & 4 to create your booking. 
                Having trouble? Call us on{" "}
                <a href="tel:1300245417" className="text-primary hover:underline">
                  1300 245 417
                </a>
              </p>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    step.number === currentStep ? 'bg-primary text-primary-foreground' : 
                    step.number < currentStep ? 'bg-accent text-accent-foreground' : 
                    'bg-muted text-muted-foreground'
                  }`}>
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-16 h-0.5 mx-2 bg-muted"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Step Content */}
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">Step 1</Badge>
                  <CardTitle>General information</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Service Type Selection */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">What kind of clean do you need?</h3>
                  <p className="text-muted-foreground mb-4">
                    General Cleaning is best suited to weekly or fortnightly services.<br />
                    Deep Cleaning is more thorough.<br />
                    End of Lease/Bond Cleaning is designed for people moving out of or into a property.<br />
                    Hourly Cleaning is best for partial cleaning services where the whole property does not need to be cleaned.
                  </p>
                  <p className="text-sm text-primary mb-6">
                    Click to see our{" "}
                    <a href="#" className="underline hover:no-underline">Cleaning Checklists</a>
                  </p>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {serviceTypes.map((service) => (
                      <div
                        key={service.id}
                        className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                          selectedService === service.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => setSelectedService(service.id)}
                      >
                        {service.featured && (
                          <Badge className="absolute -top-2 left-2 bg-primary text-primary-foreground">
                            Featured
                          </Badge>
                        )}
                        <div className="flex flex-col items-center text-center space-y-2">
                          <div className={`p-2 rounded-full ${
                            selectedService === service.id ? 'bg-primary text-primary-foreground' : 'bg-muted'
                          }`}>
                            {service.icon}
                          </div>
                          <h4 className="font-medium text-sm">{service.title}</h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Special Services */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Special services</h3>
                  <p className="text-muted-foreground mb-4">
                    In this case you will be redirected to corresponding quotation request forms.
                  </p>

                  <div className="grid grid-cols-3 gap-4">
                    {specialServices.map((service) => (
                      <div
                        key={service.id}
                        className="p-4 border border-border rounded-lg cursor-pointer hover:border-primary/50 hover:shadow-md transition-all"
                      >
                        <div className="flex flex-col items-center text-center space-y-2">
                          <div className="p-2 rounded-full bg-muted">
                            {service.icon}
                          </div>
                          <h4 className="font-medium text-sm">{service.title}</h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Home Size */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">How big is your home?</h3>
                  <p className="text-muted-foreground mb-4">
                    We use this information to estimate the overall size of your property.
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    If you have a <strong>studio/office/sunroom</strong>, please add an additional bedroom.<br />
                    If you have a separate toilet/powder room, please add an additional bathroom for the sake of simplicity.<br />
                    This will ensure your quote is accurate.
                  </p>

                  <div className="grid grid-cols-2 gap-8">
                    {/* Bedrooms */}
                    <div>
                      <Label className="text-base font-medium mb-3 block">Bedrooms</Label>
                      <div className="grid grid-cols-6 gap-2">
                        {numberOptions.map((num) => (
                          <Button
                            key={num}
                            variant={bedrooms === num ? "default" : "outline"}
                            size="sm"
                            onClick={() => setBedrooms(num)}
                            className="h-10"
                          >
                            {num}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Storeys */}
                    <div>
                      <Label className="text-base font-medium mb-3 block">Storeys</Label>
                      <div className="grid grid-cols-6 gap-2">
                        {numberOptions.slice(1, 5).map((num) => (
                          <Button
                            key={num}
                            variant={storeys === num ? "default" : "outline"}
                            size="sm"
                            onClick={() => setStoreys(num)}
                            className="h-10"
                          >
                            {num}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Bathrooms */}
                    <div>
                      <Label className="text-base font-medium mb-3 block">Bathrooms</Label>
                      <div className="grid grid-cols-6 gap-2">
                        {numberOptions.map((num) => (
                          <Button
                            key={num}
                            variant={bathrooms === num ? "default" : "outline"}
                            size="sm"
                            onClick={() => setBathrooms(num)}
                            className="h-10"
                          >
                            {num}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Laundries */}
                    <div>
                      <Label className="text-base font-medium mb-3 block">Laundries</Label>
                      <div className="grid grid-cols-6 gap-2">
                        {numberOptions.slice(0, 3).map((num) => (
                          <Button
                            key={num}
                            variant={laundries === num ? "default" : "outline"}
                            size="sm"
                            onClick={() => setLaundries(num)}
                            className="h-10"
                          >
                            {num}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* What's Included Link */}
                <div className="text-center">
                  <a href="#" className="text-primary hover:underline">
                    What's included
                  </a>
                </div>

                {/* Next Button */}
                <div className="pt-4">
                  <Button 
                    size="lg" 
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold text-lg py-4"
                    onClick={() => setCurrentStep(2)}
                  >
                    Next
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quote Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="text-white">Quote Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center text-sm">
                      <span>Service</span>
                      <span className="font-medium">$ {totalPrice}</span>
                    </div>
                    <div className="text-xs text-primary-foreground/80 mt-1">
                      {selectedService === "end-lease" ? "End of Lease/Bond Clean" :
                       selectedService === "deep" ? "Deep Clean" :
                       selectedService === "general" ? "General Clean" : "Hourly Clean"}
                    </div>
                  </div>

                  <Separator className="bg-primary-foreground/20" />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Home size</span>
                      <span>{bedrooms}</span>
                    </div>
                    <div className="text-xs text-primary-foreground/80 space-y-1">
                      <div className="flex justify-between">
                        <span>{bedrooms} Bedroom Home</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{bathrooms} Bathrooms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{laundries} Laundry room/cupboard</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{storeys} Storey/Levels</span>
                      </div>
                    </div>
                  </div>

                  <Separator className="bg-primary-foreground/20" />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>$ {subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST</span>
                      <span>$ {gst.toFixed(2)}</span>
                    </div>
                  </div>

                  <Separator className="bg-primary-foreground/20" />

                  <div className="flex justify-between font-bold text-lg">
                    <span>Total Price</span>
                    <span>$ {totalPrice}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonials Link */}
              <div className="mt-4 text-center">
                <a href="#" className="text-primary hover:underline text-sm">
                  See Testimonials ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingQuote;