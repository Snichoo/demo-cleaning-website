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
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-foreground/5" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 relative">
              {/* Floating badge */}
              <div className="inline-flex items-center space-x-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 text-sm font-medium text-primary-foreground">
                <span className="w-2 h-2 bg-primary-foreground rounded-full animate-pulse"></span>
                <span>Sydney&apos;s #1 Rated Cleaning Service</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight drop-shadow-lg">
                The Best
                <br />
                <span className="text-primary-foreground">
                  Cleaning Service
                </span>
                <br />
                in <span className="text-primary-foreground drop-shadow-lg">Sydney</span>
              </h1>
              
              <p className="text-xl text-primary-foreground/90 leading-relaxed max-w-lg drop-shadow-sm">
                Use our booking form to create a customised quote for a cleaning service in Sydney. 
                Then book your Simply Spotless home cleaning service or end of lease cleaning online in 2 minutes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8 py-6 bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:scale-105 transition-all duration-300 shadow-lg">
                  Get Your Quote
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm">
                  View Services
                </Button>
              </div>
            </div>
            
            <div className="relative lg:justify-self-end">
              {/* Decorative elements */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-accent/20 rounded-full blur-2xl"></div>
              
              {/* Main image container */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl transform rotate-3"></div>
                <img 
                  src={heroImage} 
                  alt="Spotless clean room" 
                  className="relative rounded-3xl shadow-2xl w-full h-[500px] lg:h-[600px] object-cover transform -rotate-2 hover:rotate-0 transition-transform duration-700 border-4 border-white/20"
                />
                
                {/* Floating stats card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl border border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-gray-900">5.0 Rating</div>
                      <div className="text-xs text-gray-600">159+ Reviews</div>
                    </div>
                  </div>
                </div>
                
                {/* Floating guarantee badge */}
                <div className="absolute -top-6 -right-6 bg-accent text-white rounded-full p-3 shadow-lg transform rotate-12">
                  <div className="text-center">
                    <div className="font-bold text-sm">100%</div>
                    <div className="text-xs">Guarantee</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-12 text-background" fill="currentColor" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"></path>
          </svg>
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