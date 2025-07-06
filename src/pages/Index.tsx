import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Check, X, Plus } from "lucide-react";
import { useState } from "react";

// Import images
import heroImage from "@/assets/hero-clean-room.jpg";
import endOfLeaseImage from "@/assets/end-of-lease-clean-room.jpg";
import verifiedBadgeClean from "@/assets/verified-badge-clean.png";
const googleGLogo = "/lovable-uploads/62f09e6e-dfbb-477d-9d96-884f48b77d99.png";
const googleTextLogo = "/lovable-uploads/83aa7a0b-cc33-4b7b-98cc-f881f45f6654.png";
const generalCleaningImage = "/lovable-uploads/379cf469-f7bc-42da-9f5d-b84d9c949344.png";
const deepCleaningImage = "/lovable-uploads/8b75347e-d91b-46a1-bbfd-ded446d4b356.png";
const satisfactionBadgeImage = "/lovable-uploads/721857a0-8cbc-420b-8eb8-a177304fd16c.png";
const sydneyServiceMapImage = "/lovable-uploads/d22ae5c7-0034-41a0-b474-cea438e99126.png";

const Index = () => {
  const [activeTab, setActiveTab] = useState("standard");

  const reviews = [
    { 
      name: "Vanessa Lindner", 
      text: "Wonderful work. Highly recommended", 
      rating: 5,
      date: "14/10/2024",
      avatar: "VL",
      verified: true
    },
    { 
      name: "Sonia Sofat", 
      text: "Very easy and smooth booking process. The end of lease clean was fantastic and done to a high standard and...", 
      rating: 5,
      date: "04/10/2024",
      avatar: "SS",
      verified: true
    },
    { 
      name: "Jian Tai", 
      text: "Good and thorough cleaning", 
      rating: 5,
      date: "04/10/2024",
      avatar: "JT",
      verified: true
    },
    { 
      name: "Michael Chen", 
      text: "Absolutely fantastic service! They left my home spotless and the staff were very professional.", 
      rating: 5,
      date: "28/09/2024",
      avatar: "MC",
      verified: true
    },
    { 
      name: "Sarah Williams", 
      text: "Best cleaning service in Sydney. Great value for money and attention to detail is amazing.", 
      rating: 5,
      date: "22/09/2024",
      avatar: "SW",
      verified: true
    },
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary">
          ⭐ TidyStar Cleaning
        </div>
        <nav className="hidden md:flex space-x-8">
          <a href="#services" className="text-lg text-foreground hover:text-primary transition-colors">Services</a>
          <a href="#about" className="text-lg text-foreground hover:text-primary transition-colors">About</a>
          <a href="#areas" className="text-lg text-foreground hover:text-primary transition-colors">Areas</a>
          <Button variant="default" className="text-lg">Book Now</Button>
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
              
              <h1 className="text-6xl lg:text-8xl font-bold text-primary-foreground leading-tight drop-shadow-lg">
                The Best
                <br />
                <span className="text-primary-foreground">
                  Cleaning Service
                </span>
                <br />
                in <span className="text-orange-400 drop-shadow-lg">Sydney</span>
              </h1>
              
              <p className="text-2xl text-primary-foreground/90 leading-relaxed max-w-lg drop-shadow-sm">
                Use our booking form to create a customised quote for a cleaning service in Sydney. 
                Then book your Simply Spotless home cleaning service or end of lease cleaning online in 2 minutes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-4xl px-16 py-10 bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 transition-all duration-300 shadow-2xl font-bold rounded-2xl border-4 border-orange-400">
                  Get Your Quote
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
                <div className="absolute -bottom-8 -left-8 bg-white rounded-xl p-6 shadow-xl border border-gray-100">
                  <div className="flex items-center space-x-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 fill-current" />
                      ))}
                    </div>
                    <div>
                      <div className="font-bold text-xl text-gray-900">5.0 Rating</div>
                      <div className="text-base text-gray-600">159+ Reviews</div>
                    </div>
                  </div>
                </div>
                
                {/* Floating guarantee badge */}
                <div className="absolute -top-8 -right-8 bg-accent text-white rounded-full p-6 shadow-lg transform rotate-12">
                  <div className="text-center">
                    <div className="font-bold text-xl">100%</div>
                    <div className="text-base">Guarantee</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-12 text-background" fill="currentColor" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,120V73.71c47.79-22.2,103.59-32.17,158-28,70.36,5.37,136.33,33.31,206.8,37.5C438.64,87.57,512.34,66.33,583,47.95c69.27-18,138.3-24.88,209.4-13.08,36.15,6,69.85,17.84,104.45,29.34C989.49,95,1113,134.29,1200,67.53V120Z"></path>
          </svg>
        </div>
      </section>

      {/* Google Reviews Carousel */}
      <section className="bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="flex items-center space-x-2">
                <svg className="w-8 h-8" viewBox="0 0 272 92" fill="none">
                  <path d="M115.75 47.18c0 12.77-9.99 18.64-22.25 18.64-12.25 0-22.25-5.87-22.25-18.64v-1.96h2.4v1.96c0 11.27 8.8 16.24 19.85 16.24s19.85-4.97 19.85-16.24c0-11.33-8.8-16.24-19.85-16.24-7.33 0-13.17 2.76-16.51 7.18l-1.8-1.66c3.94-5.1 10.59-8.03 18.31-8.03 12.26 0 22.25 5.87 22.25 18.64v1.11z" fill="#4285f4"/>
                  <path d="M149.77 47.18c0 12.77-9.99 18.64-22.25 18.64s-22.25-5.87-22.25-18.64 9.99-18.64 22.25-18.64 22.25 5.87 22.25 18.64zm-42.10 0c0 11.27 8.8 16.24 19.85 16.24s19.85-4.97 19.85-16.24-8.8-16.24-19.85-16.24-19.85 4.97-19.85 16.24z" fill="#ea4335"/>
                  <path d="M183.79 47.18c0 12.77-9.99 18.64-22.25 18.64s-22.25-5.87-22.25-18.64 9.99-18.64 22.25-18.64 22.25 5.87 22.25 18.64zm-42.10 0c0 11.27 8.8 16.24 19.85 16.24s19.85-4.97 19.85-16.24-8.8-16.24-19.85-16.24-19.85 4.97-19.85 16.24z" fill="#fbbc05"/>
                  <path d="M209.48 65.82h-2.4V30.54h2.4v14.02c2.66-3.94 7.75-6.02 13.17-6.02 11.05 0 19.85 4.97 19.85 16.24s-8.8 16.24-19.85 16.24c-5.42 0-10.51-2.08-13.17-6.02v0.82zm13.17-37.28c-10.45 0-15.57 6.02-15.57 16.24s5.12 16.24 15.57 16.24 15.57-6.02 15.57-16.24-5.12-16.24-15.57-16.24z" fill="#4285f4"/>
                  <path d="M269.88 30.54v35.28h-2.4V59.8c-2.66 3.94-7.75 6.02-13.17 6.02-11.05 0-19.85-4.97-19.85-16.24s8.8-16.24 19.85-16.24c5.42 0 10.51 2.08 13.17 6.02V30.54h2.4zm-15.57 8c-10.45 0-15.57 6.02-15.57 16.24s5.12 16.24 15.57 16.24 15.57-6.02 15.57-16.24-5.12-16.24-15.57-16.24z" fill="#34a853"/>
                  <path d="M52.29 42.43c0-3.64-3.05-6.64-6.75-6.64-3.64 0-6.75 3-6.75 6.64s3.11 6.64 6.75 6.64c3.7 0 6.75-3 6.75-6.64z" fill="#ea4335"/>
                  <path d="M66.64 42.43c0-3.64-3.05-6.64-6.75-6.64-3.64 0-6.75 3-6.75 6.64s3.11 6.64 6.75 6.64c3.7 0 6.75-3 6.75-6.64z" fill="#fbbc05"/>
                  <path d="M52.29 56.78c0-3.64-3.05-6.64-6.75-6.64-3.64 0-6.75 3-6.75 6.64s3.11 6.64 6.75 6.64c3.7 0 6.75-3 6.75-6.64z" fill="#4285f4"/>
                  <path d="M66.64 56.78c0-3.64-3.05-6.64-6.75-6.64-3.64 0-6.75 3-6.75 6.64s3.11 6.64 6.75 6.64c3.7 0 6.75-3 6.75-6.64z" fill="#34a853"/>
                </svg>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-current" />
                  ))}
                </div>
                <img src={googleTextLogo} alt="Google" className="h-8" />
              </div>
            </div>
            <p className="font-bold text-3xl mb-2">EXCELLENT</p>
            <p className="text-lg text-muted-foreground">Based on 293 reviews</p>
          </div>
          
          <div className="relative overflow-hidden">
            <div className="flex animate-slide-infinite gap-6">
              {/* First set of reviews */}
              {reviews.map((review, index) => (
                <div key={index} className="flex-shrink-0 w-80">
                  <Card className="p-6 h-full shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                          {review.avatar}
                        </div>
                         <div className="flex-1">
                           <div className="flex items-center space-x-2 mb-1">
                             <h4 className="font-semibold text-lg text-foreground">{review.name}</h4>
                           </div>
                           <div className="flex items-center space-x-2 mb-2">
                             <div className="flex text-yellow-400">
                               {[...Array(5)].map((_, i) => (
                                 <Star key={i} className="w-4 h-4 fill-current" />
                               ))}
                             </div>
                              {review.verified && (
                                <div className="w-6 h-6">
                                  <img src={verifiedBadgeClean} alt="Verified" className="w-full h-full" />
                                </div>
                              )}
                           </div>
                           <p className="text-base text-muted-foreground mb-3">{review.date}</p>
                         </div>
                          <div className="flex-shrink-0">
                            <img src={googleGLogo} alt="Google" className="w-8 h-8" />
                          </div>
                      </div>
                      <p className="text-lg text-foreground leading-relaxed">{review.text}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
              {/* Duplicate set for infinite loop */}
              {reviews.map((review, index) => (
                <div key={`duplicate-${index}`} className="flex-shrink-0 w-80">
                  <Card className="p-6 h-full shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                          {review.avatar}
                        </div>
                         <div className="flex-1">
                           <div className="flex items-center space-x-2 mb-1">
                             <h4 className="font-semibold text-lg text-foreground">{review.name}</h4>
                           </div>
                           <div className="flex items-center space-x-2 mb-2">
                             <div className="flex text-yellow-400">
                               {[...Array(5)].map((_, i) => (
                                 <Star key={i} className="w-4 h-4 fill-current" />
                               ))}
                             </div>
                              {review.verified && (
                                <div className="w-6 h-6">
                                  <img src={verifiedBadgeClean} alt="Verified" className="w-full h-full" />
                                </div>
                              )}
                           </div>
                           <p className="text-base text-muted-foreground mb-3">{review.date}</p>
                         </div>
                          <div className="flex-shrink-0">
                            <img src={googleGLogo} alt="Google" className="w-8 h-8" />
                          </div>
                      </div>
                      <p className="text-lg text-foreground leading-relaxed">{review.text}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-4 py-16">
        <h2 className="text-4xl lg:text-5xl font-bold text-center mb-12">Our Services</h2>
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
                  className="w-full h-full object-cover object-[center_20%] transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-lg text-muted-foreground mb-4">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-primary">{service.price}</span>
                  <Button variant="outline" className="text-lg">Learn More</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-12">What Makes Us Different?</h2>
          <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-service overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary text-primary-foreground">
                  <tr>
                    <th className="text-left p-4 text-lg font-semibold">Benefits</th>
                    <th className="text-center p-4 text-lg font-semibold">TidyStar Cleaning</th>
                    <th className="text-center p-4 text-lg font-semibold">Standard Cleaning Companies</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-secondary/10" : "bg-background"}>
                      <td className="p-4 text-lg font-medium">{row.benefit}</td>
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

      {/* Cleaning Checklist Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl lg:text-5xl font-bold text-center mb-12">Our Complete Cleaning Checklist</h2>
        
        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button 
              className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                activeTab === "standard" 
                  ? "bg-red-500 text-white" 
                  : "text-blue-600 hover:bg-blue-50"
              }`}
              onClick={() => setActiveTab("standard")}
            >
              Standard
            </button>
            <button 
              className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                activeTab === "deep" 
                  ? "bg-red-500 text-white" 
                  : "text-blue-600 hover:bg-blue-50"
              }`}
              onClick={() => setActiveTab("deep")}
            >
              Deep
            </button>
            <button 
              className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                activeTab === "move" 
                  ? "bg-red-500 text-white" 
                  : "text-blue-600 hover:bg-blue-50"
              }`}
              onClick={() => setActiveTab("move")}
            >
              Move in/Out
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="text-center mb-12">
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            {activeTab === "standard" && "Our standard cleaning service is ideal for recurring cleans, helping customers maintain a well-kept home over longer periods."}
            {activeTab === "deep" && "Our deep cleaning service provides comprehensive cleaning that goes beyond the surface, perfect for seasonal cleans or preparing for special occasions."}
            {activeTab === "move" && "Our move in/out cleaning service ensures your property is spotless for the next occupants, with our 100% bond back guarantee."}
          </p>
        </div>

        {/* Checklist Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {activeTab === "standard" && (
            <>
              {/* Bedroom, Living Room and All Common Areas */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/059cd865-1215-4c12-b700-e927818ce020.png" 
                    alt="Bedroom and Living Areas" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold text-center">Bedroom, Living Room<br />& All Common Areas</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Empty bins</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Vacuum and mop all floors</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Dust and wipe down all surfaces</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Dust furniture</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean window ledges</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Make beds (upon request)</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean hallways, staircases</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Quick de-clutter of floors</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Wipe down electronics</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Inside windows</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean cobwebs</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean light switches and doorknobs</span>
                  </div>
                </div>
              </div>

              {/* Bathroom */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/b90629f4-2a50-4c64-beb9-edda94c37c30.png" 
                    alt="Bathroom Cleaning" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Bathroom</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean all surfaces</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Scrub toilets</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean outside of cabinets and drawers</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean sinks</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Rinse and wipe bathtubs</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean mirrors</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean inside cabinets, drawers and shelves</span>
                  </div>
                </div>
              </div>

              {/* Kitchen */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/c2e1d7c7-1005-46b0-ac6e-4bcdb539ad12.png" 
                    alt="Kitchen Cleaning" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Kitchen</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Wet wipe outside of fridge</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean all surfaces</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Wipe down outside of appliances</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean sink</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean stove</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Wipe down outside of oven</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean outside of cabinets and drawers</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean range hood and filters</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean inside oven</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean inside cabinets, drawers and shelves</span>
                  </div>
                </div>
              </div>

              {/* Optional Extras */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/b3121347-6724-41d6-97d9-3cf5bef8a2c7.png" 
                    alt="Optional Extras" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Optional Extras</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">End of Lease Cleaning</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Deep Cleaning</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Inside Cabinets</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Inside Fridge</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Inside Oven</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Interior Windows</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Washing Dishes</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Skirting Boards</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Blinds</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Walls</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Carpet steam cleaning</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "deep" && (
            <>
              {/* Bedroom, Living Room and All Common Areas - Deep */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/059cd865-1215-4c12-b700-e927818ce020.png" 
                    alt="Bedroom and Living Areas" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold text-center">Bedroom, Living Room<br />& All Common Areas</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Empty bins</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Vacuum and mop all floors</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Dust and wipe down all surfaces</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean cobwebs</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean light switches and doorknobs</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Dust furniture</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean window ledges</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Make beds (upon request)</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean hallways, staircases</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Quick de-clutter of floors</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Wipe down electronics</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Ceiling fans and air-condition vents/filters detailed</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Detailed skirting boards</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Detail all doors and door frames</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean inside cabinets, drawers and shelves</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Inside windows</span>
                  </div>
                </div>
              </div>

              {/* Bathroom - Deep */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/b90629f4-2a50-4c64-beb9-edda94c37c30.png" 
                    alt="Bathroom Cleaning" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Bathroom</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean all surfaces</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Scrub toilets</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean outside of cabinets and drawers</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean sinks</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Rinse and wipe bathtubs</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean mirrors</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean inside cabinets, drawers and shelves</span>
                  </div>
                </div>
              </div>

              {/* Kitchen - Deep */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/c2e1d7c7-1005-46b0-ac6e-4bcdb539ad12.png" 
                    alt="Kitchen Cleaning" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Kitchen</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Wet wipe outside of fridge</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean all surfaces</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Wipe down outside of appliances</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean sink</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean stove</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Wipe down outside of oven</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-4 h-4 text-black mt-1 flex-shrink-0" />
                    <span className="text-sm">Clean outside of cabinets and drawers</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean range hood and filters</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean inside oven</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <X className="w-4 h-4 text-black/30 mt-1 flex-shrink-0" />
                    <span className="text-sm opacity-30">Clean inside cabinets, drawers and shelves</span>
                  </div>
                </div>
              </div>

              {/* Optional Extras - Deep */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/b3121347-6724-41d6-97d9-3cf5bef8a2c7.png" 
                    alt="Optional Extras" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Optional Extras</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">End of Lease Cleaning</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Inside Cabinets</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Inside Fridge</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Inside Oven</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Interior Windows</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Washing Dishes</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Skirting Boards</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Blinds</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Walls</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Carpet steam cleaning</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "move" && (
            <>
              {/* Bedroom, Living Room and All Common Areas */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/059cd865-1215-4c12-b700-e927818ce020.png" 
                    alt="Bedroom and Living Areas" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold text-center">Bedroom, Living Room<br />& All Common Areas</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Vacuum and mop all floors</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Dust and wipe down all surfaces</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean cobwebs</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean light switches and doorknobs</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Dust furniture</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean window ledges</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean hallways, staircases</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Ceiling fans and aircon vents/filters detailed</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Detailed cleaning of skirting boards</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Detail all doors and door frames</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean inside cabinets, drawers and shelves</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Inside windows</span>
                  </div>
                </div>
              </div>

              {/* Bathroom */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/b90629f4-2a50-4c64-beb9-edda94c37c30.png" 
                    alt="Bathroom Cleaning" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Bathroom</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean all surfaces</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Scrub toilets</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean outside of cabinets and drawers</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean sinks</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Rinse and wipe bathtubs</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean mirrors</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean inside cabinets, drawers and shelves</span>
                  </div>
                </div>
              </div>

              {/* Kitchen */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/c2e1d7c7-1005-46b0-ac6e-4bcdb539ad12.png" 
                    alt="Kitchen Cleaning" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Kitchen</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Wet wipe outside of fridge</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean all surfaces</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Wipe down outside of appliances</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean sink</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean stove</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Wipe down outside of oven</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean outside of cabinets and drawers</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean range hood and filters</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean inside oven</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">Clean inside cabinets, drawers and shelves</span>
                  </div>
                </div>
              </div>

              {/* Optional Extras */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src="/lovable-uploads/b3121347-6724-41d6-97d9-3cf5bef8a2c7.png" 
                    alt="Optional Extras" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Optional Extras</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Complete wall washing</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 border-2 border-gray-400 rounded mt-1 flex-shrink-0 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="text-sm">Carpet steam cleaning</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Book Now Button */}
        <div className="text-center">
          <Button size="lg" className="text-2xl px-12 py-6 bg-orange-500 text-white hover:bg-orange-600 transition-all duration-300 shadow-lg font-bold rounded-xl">
            BOOK NOW
          </Button>
        </div>
      </section>

      {/* Satisfaction Guarantee */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative flex justify-center">
            <img 
              src={satisfactionBadgeImage} 
              alt="100% Satisfaction Guaranteed" 
              className="w-[500px] h-[500px] object-contain"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold">
              We offer a <span className="text-accent">100% satisfaction guarantee</span> on our cleaning services.
            </h2>
            <p className="text-xl text-muted-foreground">
              If your cleaner misses something on the <strong>cleaning service checklist</strong>, 
              we'll send the cleaner back to redo it free of charge.
            </p>
            <p className="text-xl text-muted-foreground">
              We also offer a <strong className="text-accent">100% bond back guarantee</strong> on end of lease cleaning services.
            </p>
            <p className="text-xl text-muted-foreground">
              If your cleaners miss something on your <strong>end of lease cleaning checklist</strong>, 
              we'll send the cleaners back free of charge.
            </p>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section id="areas" className="bg-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-6">Areas We Service</h2>
          <p className="text-lg text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
            Simply Spotless provides home cleaning services to most of Sydney. The map below shows the areas of Sydney 
            that we service in Green. If your home is located within one of the areas shown in green, 
            then you can be certain that we currently service your area.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-12">
            {serviceAreas.map((area, index) => (
              <Card key={index} className="p-4 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <span className="text-lg font-medium">{area}</span>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center py-8">
            <img 
              src={sydneyServiceMapImage} 
              alt="Sydney service areas map" 
              className="w-full max-w-[1200px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">⭐ TidyStar Cleaning</h3>
              <p className="text-lg text-primary-foreground/80">
                Sydney's most trusted cleaning service with 100% satisfaction guarantee.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-lg text-primary-foreground/80">
                <li>General Home Cleaning</li>
                <li>End of Lease Cleaning</li>
                <li>Deep Cleaning</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-lg text-primary-foreground/80">
                <li>Phone: (02) 1234 5678</li>
                <li>Email: info@tidystarcleaning.com.au</li>
                <li>Available 7 days a week</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="text-lg text-primary-foreground border-primary-foreground/20">
                  Facebook
                </Button>
                <Button variant="outline" size="sm" className="text-lg text-primary-foreground border-primary-foreground/20">
                  Instagram
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
            <p className="text-lg text-primary-foreground/80">
              © 2024 TidyStar Cleaning. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;