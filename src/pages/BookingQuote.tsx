import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Building, Clock, Heart, Home, Briefcase } from "lucide-react";

const BookingQuote = () => {
  const [selectedService, setSelectedService] = useState("End of Lease/Bond Clean");
  const [selectedBedrooms, setSelectedBedrooms] = useState(2);
  const [selectedStoreys, setSelectedStoreys] = useState(2);
  const [selectedBathrooms, setSelectedBathrooms] = useState(2);
  const [selectedLaundries, setSelectedLaundries] = useState(1);
  const [selectedSpecialServices, setSelectedSpecialServices] = useState<string[]>([]);

  const services = [
    {
      id: "general",
      name: "General Clean",
      icon: <Sparkles className="w-8 h-8" />,
      description: "General Cleaning is best suited for weekly or fortnightly services."
    },
    {
      id: "deep",
      name: "Deep Clean",
      icon: <Building className="w-8 h-8" />,
      description: "Deep Cleaning is more thorough."
    },
    {
      id: "endlease",
      name: "End of Lease/Bond Clean",
      icon: <Home className="w-8 h-8" />,
      description: "End of Lease/Bond Cleaning is designed for people moving out of or into a property."
    },
    {
      id: "hourly",
      name: "Hourly Clean",
      icon: <Clock className="w-8 h-8" />,
      description: "Hourly Cleaning is best for partial cleaning services where the whole property does not need to be cleaned."
    }
  ];

  const specialServices = [
    {
      id: "ndis",
      name: "NDIS Cleaning",
      icon: <Heart className="w-8 h-8" />
    },
    {
      id: "office",
      name: "Office Cleaning",
      icon: <Briefcase className="w-8 h-8" />
    },
    {
      id: "commercial",
      name: "Commercial Cleaning",
      icon: <Building className="w-8 h-8" />
    }
  ];

  const handleSpecialServiceToggle = (serviceId: string) => {
    setSelectedSpecialServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="text-2xl font-bold text-primary">
            ⭐ TidyStar Cleaning
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-8">
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  Create a quote & complete your booking
                </h1>
                <p className="text-gray-600 mb-2">
                  Complete steps 1 & 2 to create a quote. Then complete steps 3 & 4 to create your booking. Having trouble? Call us on{" "}
                  <a href="tel:1300245417" className="text-primary hover:underline">
                    1300 245 417
                  </a>
                </p>
              </div>

              {/* Progress Steps */}
              <div className="flex items-center mb-8">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    1
                  </div>
                  <div className="w-16 h-0.5 bg-gray-300 mx-2"></div>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-semibold">
                    2
                  </div>
                  <div className="w-16 h-0.5 bg-gray-300 mx-2"></div>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-semibold">
                    3
                  </div>
                  <div className="w-16 h-0.5 bg-gray-300 mx-2"></div>
                </div>
                <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-semibold">
                  4
                </div>
              </div>

              {/* Step 1 Header */}
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <Badge variant="outline" className="mr-3">Step 1</Badge>
                  <h2 className="text-2xl font-semibold">General information</h2>
                </div>
              </div>

              {/* Service Selection */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">What kind of clean do you need?</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.name)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedService === service.name
                          ? "border-primary bg-primary text-white"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex flex-col items-center text-center space-y-2">
                        <div className={selectedService === service.name ? "text-white" : "text-primary"}>
                          {service.icon}
                        </div>
                        <span className="font-medium">{service.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>General Cleaning is best suited for weekly or fortnightly services.</p>
                  <p>Deep Cleaning is more thorough.</p>
                  <p>End of Lease/Bond Cleaning is designed for people moving out of or into a property.</p>
                  <p>Hourly Cleaning is best for partial cleaning services where the whole property does not need to be cleaned.</p>
                </div>
                <p className="text-sm text-primary mt-2">
                  Click to see our <a href="#" className="hover:underline">Cleaning Checklists</a>
                </p>
              </div>

              {/* Special Services */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-2">Special services</h3>
                <p className="text-sm text-gray-600 mb-4">
                  In this case you will be redirected to corresponding quotation request forms.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {specialServices.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => handleSpecialServiceToggle(service.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedSpecialServices.includes(service.id)
                          ? "border-primary bg-primary text-white"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex flex-col items-center text-center space-y-2">
                        <div className={selectedSpecialServices.includes(service.id) ? "text-white" : "text-primary"}>
                          {service.icon}
                        </div>
                        <span className="font-medium text-sm">{service.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Home Size */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">How big is your home?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  We use this information to estimate the overall size of your property.
                </p>
                <div className="text-sm text-gray-600 mb-4 space-y-1">
                  <p>If you have a <strong>studio/office/sunroom</strong>, please add an additional 'bedroom'.</p>
                  <p>If you have a separate toilet/powder room, please add an additional 'bathroom' for the sake of simplicity.</p>
                  <p>This will ensure your quote is accurate.</p>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  {/* Bedrooms */}
                  <div>
                    <h4 className="font-medium mb-3">Bedrooms</h4>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <button
                          key={num}
                          onClick={() => setSelectedBedrooms(num)}
                          className={`w-10 h-10 rounded border-2 font-medium transition-all ${
                            selectedBedrooms === num
                              ? "border-primary bg-primary text-white"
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
                    <div className="flex gap-2">
                      {[1, 2, 3].map((num) => (
                        <button
                          key={num}
                          onClick={() => setSelectedStoreys(num)}
                          className={`w-10 h-10 rounded border-2 font-medium transition-all ${
                            selectedStoreys === num
                              ? "border-primary bg-primary text-white"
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
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <button
                          key={num}
                          onClick={() => setSelectedBathrooms(num)}
                          className={`w-10 h-10 rounded border-2 font-medium transition-all ${
                            selectedBathrooms === num
                              ? "border-primary bg-primary text-white"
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
                    <div className="flex gap-2">
                      {[0, 1, 2].map((num) => (
                        <button
                          key={num}
                          onClick={() => setSelectedLaundries(num)}
                          className={`w-10 h-10 rounded border-2 font-medium transition-all ${
                            selectedLaundries === num
                              ? "border-primary bg-primary text-white"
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

              {/* What's included link */}
              <div className="mb-8">
                <a href="#" className="text-primary hover:underline text-sm">
                  What's included ▽
                </a>
              </div>

              {/* Next Button */}
              <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold text-lg py-3">
                Next
              </Button>
            </div>
          </div>

          {/* Quote Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-primary text-white sticky top-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Quote Summary</h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Service</span>
                    <span className="font-medium">End of Lease/Bond Clean</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>Home size</span>
                    <div className="text-right">
                      <div>{selectedBedrooms} Bedroom Home</div>
                      <div>{selectedBathrooms} Bathrooms</div>
                      <div>{selectedLaundries} Laundry room/cupboard</div>
                      <div>{selectedStoreys} Storey/Levels</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/20 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>$ 443.64</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>GST</span>
                    <span>$ 44.36</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t border-white/20 pt-2">
                    <span>Total Price</span>
                    <span>$ 488</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/20">
                  <a href="#" className="text-sm text-white/80 hover:text-white">
                    See Testimonials ▽
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingQuote;