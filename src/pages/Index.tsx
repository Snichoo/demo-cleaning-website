import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Check, X } from "lucide-react";

// Import images
import heroImage from "@/assets/hero-clean-room.jpg";
import generalCleaningImage from "@/assets/general-cleaning.jpg";
import endOfLeaseImage from "@/assets/end-of-lease.jpg";
import deepCleaningImage from "@/assets/deep-cleaning.jpg";
import satisfactionImage from "@/assets/satisfaction-guarantee.jpg";
import sydneyMapImage from "@/assets/sydney-map.jpg";

const Index = () => {
  const [currentReview, setCurrentReview] = useState(0);
  
  const reviews = [
    { name: "Sarah M.", text: "Absolutely fantastic service! They left my home spotless.", rating: 5 },
    { name: "David L.", text: "Professional and reliable. Highly recommend TidyStar!", rating: 5 },
    { name: "Emma R.", text: "Amazing attention to detail. Will definitely book again.", rating: 5 },
    { name: "Michael K.", text: "Best cleaning service in Sydney. Great value for money.", rating: 5 },
  ];

  const services = [
    {
      title: "General Home Cleaning",
      description: "For a flat or hourly rate, enjoy a spotless home with our general house cleaning services.",
      price: "Starts from $152",
      image: generalCleaningImage,
      isRecommended: false,
    },
    {
      title: "End of Lease Cleaning",
      description: "End of lease cleaning services in Sydney with a 100% bond back guarantee",
      price: "Starts from $390",
      image: endOfLeaseImage,
      isRecommended: false,
    },
    {
      title: "Deep Cleaning",
      description: "Our deep cleaning services reach every corner of your home, removing dirt and grime from areas that are often overlooked.",
      price: "Starting from $183",
      image: deepCleaningImage,
      isRecommended: true,
    },
  ];

  const comparisonData = [
    { benefit: "Trusted & Vetted Cleaners", tidyStar: true, standard: false },
    { benefit: "Tailored Service, No Hidden Fees", tidyStar: true, standard: false },
    { benefit: "Lightning-fast customer service", tidyStar: true, standard: false },
    { benefit: "Simple online booking system", tidyStar: true, standard: false },
    { benefit: "Same Cleaning Team Each Time", tidyStar: true, standard: false },
    { benefit: "Fully insured and reliable", tidyStar: true, standard: false },
  ];

  const serviceAreas = [
    "The Hills District", "North Shore", "Northern Beaches", "Macquarie and Ryde",
    "The Inner West", "Canterbury & Bankstown", "Bayside", "Eastern Suburbs",
    "Parramatta Region", "Greater Western Sydney", "Sutherland Shire",
    "South Western Sydney", "South Sydney", "Sydney CBD"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary">
          ⭐ TidyStar Cleaning
        </div>
        <nav className="hidden md:flex space-x-8">
          <a href="#services" className="text-foreground hover:text-primary transition-colors">Services</a>
          <a href="#about" className="text-foreground hover:text-primary transition-colors">About</a>
          <a href="#areas" className="text-foreground hover:text-primary transition-colors">Areas</a>
          <Button variant="default">Book Now</Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
              The Best Cleaning Service in <span className="text-primary">Sydney</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Use our booking form to create a customised quote for a cleaning service in Sydney. 
              Then book your Simply Spotless home cleaning service or end of lease cleaning online in 2 minutes.
            </p>
            <Button size="lg" className="text-lg px-8 py-6">
              Get Your Quote
            </Button>
          </div>
          <div className="relative">
            <img 
              src={heroImage} 
              alt="Spotless clean room" 
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-hero-gradient rounded-2xl"></div>
          </div>
        </div>
      </section>

      {/* Google Reviews Slider */}
      <section className="bg-secondary/30 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-8">
            <div className="flex items-center space-x-4">
              <div className="text-3xl font-bold text-blue-600">Google</div>
              <div className="flex items-center space-x-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="font-semibold">5.0</span>
              </div>
            </div>
            <div className="text-center">
              <p className="font-semibold">Excellent based on 159 reviews</p>
              <div className="mt-2 transition-all duration-500 ease-in-out">
                <p className="text-sm text-muted-foreground">"{reviews[currentReview].text}"</p>
                <p className="text-sm font-medium mt-1">- {reviews[currentReview].name}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-4 py-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2">
              {service.isRecommended && (
                <Badge className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground">
                  Recommended
                </Badge>
              )}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-primary">{service.price}</span>
                  <Button variant="outline">Learn More</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">What Makes Us Different?</h2>
          <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-service overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary text-primary-foreground">
                  <tr>
                    <th className="text-left p-4 font-semibold">Benefits</th>
                    <th className="text-center p-4 font-semibold">TidyStar Cleaning</th>
                    <th className="text-center p-4 font-semibold">Standard Cleaning Companies</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-secondary/10" : "bg-background"}>
                      <td className="p-4 font-medium">{row.benefit}</td>
                      <td className="p-4 text-center">
                        {row.tidyStar ? (
                          <Check className="w-6 h-6 text-accent mx-auto" />
                        ) : (
                          <X className="w-6 h-6 text-destructive mx-auto" />
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {row.standard ? (
                          <Check className="w-6 h-6 text-accent mx-auto" />
                        ) : (
                          <X className="w-6 h-6 text-destructive mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Satisfaction Guarantee */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img 
              src={satisfactionImage} 
              alt="Satisfaction guarantee" 
              className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">
              We offer a <span className="text-accent">100% satisfaction guarantee</span> on our cleaning services.
            </h2>
            <p className="text-lg text-muted-foreground">
              If your cleaner misses something on the <strong>cleaning service checklist</strong>, 
              we'll send the cleaner back to redo it free of charge.
            </p>
            <p className="text-lg text-muted-foreground">
              We also offer a <strong className="text-accent">100% bond back guarantee</strong> on end of lease cleaning services.
            </p>
            <p className="text-lg text-muted-foreground">
              If your cleaners miss something on your <strong>end of lease cleaning checklist</strong>, 
              we'll send the cleaners back free of charge.
            </p>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section id="areas" className="bg-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-6">Areas We Service</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
            Simply Spotless provides home cleaning services to most of Sydney. The map below shows the areas of Sydney 
            that we service in Green. If your home is located within one of the areas shown in green, 
            then you can be certain that we currently service your area.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
            {serviceAreas.map((area, index) => (
              <Card key={index} className="p-4 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <span className="font-medium">{area}</span>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="relative">
            <img 
              src={sydneyMapImage} 
              alt="Sydney service areas map" 
              className="w-full h-[500px] lg:h-[600px] object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">⭐ TidyStar Cleaning</h3>
              <p className="text-primary-foreground/80">
                Sydney's most trusted cleaning service with 100% satisfaction guarantee.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>General Home Cleaning</li>
                <li>End of Lease Cleaning</li>
                <li>Deep Cleaning</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>Phone: (02) 1234 5678</li>
                <li>Email: info@tidystarcleaning.com.au</li>
                <li>Available 7 days a week</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="text-primary-foreground border-primary-foreground/20">
                  Facebook
                </Button>
                <Button variant="outline" size="sm" className="text-primary-foreground border-primary-foreground/20">
                  Instagram
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
            <p className="text-primary-foreground/80">
              © 2024 TidyStar Cleaning. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;