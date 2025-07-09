import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Star, Check, X, Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Import images
import heroImage from "/lovable-uploads/f95aaec9-9081-472d-8441-55ad3aa6ff51.png";
import endOfLeaseImage from "@/assets/end-of-lease-clean-room.jpg";
import verifiedBadgeClean from "@/assets/verified-badge-clean.png";
import profileVanessa from "@/assets/profile-vanessa.jpg";
import profileSonia from "@/assets/profile-sonia.jpg";
import profileJian from "@/assets/profile-jian.jpg";
import profileMichael from "@/assets/profile-michael.jpg";
import profileSarah from "@/assets/profile-sarah.jpg";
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
      avatar: "V",
      verified: true,
      profileImage: profileVanessa,
      avatarBg: "#5C6BC0"
    },
    { 
      name: "Sonia Sofat", 
      text: "Very easy and smooth booking process. The end of lease clean was fantastic and done to a high standard and...",
      rating: 5,
      date: "04/10/2024",
      avatar: "S",
      verified: true,
      profileImage: profileSonia,
      avatarBg: "#EC407A"
    },
    { 
      name: "Jian Tai", 
      text: "Good and thorough cleaning", 
      rating: 5,
      date: "04/10/2024",
      avatar: "J",
      verified: true,
      profileImage: profileJian,
      avatarBg: "#F4511E"
    },
    { 
      name: "Michael Chen", 
      text: "Absolutely fantastic service! They left my home spotless and the staff were very professional.",
      rating: 5,
      date: "28/09/2024",
      avatar: "M",
      verified: true,
      profileImage: profileMichael,
      avatarBg: "#5C6BC0"
    },
    { 
      name: "Sarah Williams", 
      text: "Best cleaning service in Sydney. Great value for money and attention to detail is amazing.",
      rating: 5,
      date: "22/09/2024",
      avatar: "S",
      verified: true,
      profileImage: profileSarah,
      avatarBg: "#EC407A"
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
      title: "Deep Cleaning",
      description: "Our deep cleaning services reach every corner of your home, removing dirt and grime from areas that are often overlooked.",
      price: "Starting from $183",
      image: deepCleaningImage,
      isRecommended: true,
    },
    {
      title: "End of Lease Cleaning",
      description: "End of lease cleaning services in Sydney with a 100% bond back guarantee",
      price: "Starts from $390",
      image: endOfLeaseImage,
      isRecommended: false,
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
    <div className="min-h-screen bg-background pt-16 sm:pt-20">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-foreground/5" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 sm:space-y-10 relative max-w-3xl">
              {/* Floating badge */}
              <div className="inline-flex items-center space-x-2 sm:space-x-3 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 sm:px-8 py-2 sm:py-4 text-sm sm:text-xl font-medium text-primary-foreground">
                <span className="w-2 h-2 sm:w-3 sm:h-3 bg-primary-foreground rounded-full animate-pulse"></span>
                <span className="text-xs sm:text-base lg:text-xl">Sydney&apos;s #1 Rated Cleaning Service</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-bold text-primary-foreground leading-tight drop-shadow-lg">
                The Best
                <br />
                <span className="text-primary-foreground">Cleaning Service</span>
                <br />
                in <span className="text-orange-400 drop-shadow-lg">Sydney</span>
              </h1>
              
              <p className="text-base sm:text-lg lg:text-2xl text-primary-foreground/90 leading-relaxed max-w-2xl drop-shadow-sm">
                Use our booking form to create a customised quote for a cleaning service in Sydney. 
                Then book your Simply Spotless home cleaning service or end of lease cleaning online in 2 minutes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <Button size="lg" className="text-lg sm:text-2xl lg:text-5xl px-8 sm:px-12 lg:px-20 py-4 sm:py-6 lg:py-12 bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 transition-all duration-300 shadow-2xl font-bold rounded-xl sm:rounded-2xl border-2 sm:border-4 border-orange-400" asChild>
                  <Link to="/booking">Get Your Quote</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative lg:justify-self-end mt-8 lg:mt-0 hidden sm:block">
              {/* Decorative elements - hidden on mobile */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-3xl hidden sm:block"></div>
              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-accent/20 rounded-full blur-2xl hidden sm:block"></div>
              
              {/* Main image container */}
              <div className="relative flex justify-center">
                <img 
                  src={heroImage} 
                  alt="Professional cleaner with cleaning supplies" 
                  className="relative w-full max-w-xs sm:max-w-md h-auto object-contain"
                />
                
                {/* Floating stats card */}
                <div className="absolute bottom-4 sm:bottom-8 left-2 sm:left-4 bg-white rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-xl border border-gray-100 z-10">
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <div className="flex text-yellow-400">
                      {[...Array(4)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 sm:w-5 sm:h-5 fill-current" />
                      ))}
                      <div className="relative w-3 h-3 sm:w-5 sm:h-5">
                        <Star className="w-3 h-3 sm:w-5 sm:h-5 text-gray-300 fill-current absolute" />
                        <div className="absolute inset-0 overflow-hidden w-1/2">
                          <Star className="w-3 h-3 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-sm sm:text-lg text-gray-900">4.5 Rating</div>
                      <div className="text-xs sm:text-sm text-gray-600">Based on 289 reviews</div>
                    </div>
                  </div>
                </div>
                
                {/* Floating guarantee badge */}
                <div className="absolute top-4 sm:top-8 right-2 sm:right-4 bg-accent text-white rounded-full p-2 sm:p-4 shadow-lg transform rotate-12 z-10">
                  <div className="text-center">
                    <div className="font-bold text-sm sm:text-lg">100%</div>
                    <div className="text-xs sm:text-sm">Guarantee</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-8 sm:h-12 text-background" fill="currentColor" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,120V73.71c47.79-22.2,103.59-32.17,158-28,70.36,5.37,136.33,33.31,206.8,37.5C438.64,87.57,512.34,66.33,583,47.95c69.27-18,138.3-24.88,209.4-13.08,36.15,6,69.85,17.84,104.45,29.34C989.49,95,1113,134.29,1200,67.53V120Z"></path>
          </svg>
        </div>
      </section>

      {/* Google Reviews Carousel */}
      <section className="bg-secondary/30 py-8 sm:py-12 overflow-x-hidden" style={{ touchAction: 'pan-y pinch-zoom' }}>
        <div className="container mx-auto px-4 overflow-x-hidden">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
            {/* Left side - Rating info */}
            <div className="flex-shrink-0 text-center w-full sm:w-auto">
              <p className="font-bold text-xl sm:text-3xl mb-2">EXCELLENT</p>
              <div className="flex items-center justify-center space-x-1 mb-2">
                <div className="flex text-yellow-400">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  ))}
                  <div className="relative w-4 h-4 sm:w-5 sm:h-5">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 fill-current absolute" />
                    <div className="absolute inset-0 overflow-hidden w-1/2">
                      <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3">Based on 293 reviews</p>
              <img src={googleTextLogo} alt="Google" className="h-6 sm:h-8 mx-auto" />
            </div>
            
            {/* Right side - Reviews carousel */}
            <div className="flex-1">
              <div className="relative overflow-hidden mask-gradient" style={{ touchAction: 'pan-y pinch-zoom' }}>
                <div className="flex animate-slide-infinite gap-3 sm:gap-4 will-change-transform" style={{ width: '300%' }}>
                  {/* First set of reviews */}
                  {reviews.map((review, index) => (
                    <div key={index} className="flex-shrink-0 w-64 sm:w-72">
                      <Card className="p-3 sm:p-4 h-full shadow-sm border border-gray-200">
                        <CardContent className="p-0">
                          <div className="flex items-start justify-between mb-2 sm:mb-3">
                            <div className="flex items-center space-x-2 sm:space-x-3">
                              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm`} style={index === 0 ? {} : { backgroundColor: review.avatarBg }}>
                                {index === 0 ? (
                                  <img src={review.profileImage} alt={review.name} className="w-full h-full object-cover rounded-full" />
                                ) : (
                                  review.avatar
                                )}
                              </div>
                              <div>
                                <h4 className="font-medium text-sm text-foreground">{review.name}</h4>
                                <p className="text-xs text-muted-foreground">{review.date}</p>
                              </div>
                            </div>
                            <img src={googleGLogo} alt="Google" className="w-5 h-5" />
                          </div>
                          
                          <div className="flex items-center space-x-2 mb-3">
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            {review.verified && (
                              <div className="w-4 h-4">
                                <img src="/lovable-uploads/7aa446f0-344a-439f-bddf-7de62eff9f75.png" alt="Verified" className="w-full h-full" />
                              </div>
                            )}
                          </div>
                          
                          <p className="text-sm text-foreground leading-relaxed">{review.text}</p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                  {/* Duplicate sets for seamless loop */}
                  {reviews.map((review, index) => (
                    <div key={`duplicate-${index}`} className="flex-shrink-0 w-64 sm:w-72">
                      <Card className="p-3 sm:p-4 h-full shadow-sm border border-gray-200">
                        <CardContent className="p-0">
                          <div className="flex items-start justify-between mb-2 sm:mb-3">
                            <div className="flex items-center space-x-2 sm:space-x-3">
                              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm`} style={index === 0 ? {} : { backgroundColor: review.avatarBg }}>
                                {index === 0 ? (
                                  <img src={review.profileImage} alt={review.name} className="w-full h-full object-cover rounded-full" />
                                ) : (
                                  review.avatar
                                )}
                              </div>
                              <div>
                                <h4 className="font-medium text-sm text-foreground">{review.name}</h4>
                                <p className="text-xs text-muted-foreground">{review.date}</p>
                              </div>
                            </div>
                            <img src={googleGLogo} alt="Google" className="w-5 h-5" />
                          </div>
                          
                          <div className="flex items-center space-x-2 mb-3">
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            {review.verified && (
                              <div className="w-4 h-4">
                                <img src="/lovable-uploads/7aa446f0-344a-439f-bddf-7de62eff9f75.png" alt="Verified" className="w-full h-full" />
                              </div>
                            )}
                          </div>
                          
                          <p className="text-sm text-foreground leading-relaxed">{review.text}</p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                  {/* Third set for extra buffer */}
                  {reviews.map((review, index) => (
                    <div key={`duplicate-2-${index}`} className="flex-shrink-0 w-64 sm:w-72">
                      <Card className="p-3 sm:p-4 h-full shadow-sm border border-gray-200">
                        <CardContent className="p-0">
                          <div className="flex items-start justify-between mb-2 sm:mb-3">
                            <div className="flex items-center space-x-2 sm:space-x-3">
                              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm`} style={index === 0 ? {} : { backgroundColor: review.avatarBg }}>
                                {index === 0 ? (
                                  <img src={review.profileImage} alt={review.name} className="w-full h-full object-cover rounded-full" />
                                ) : (
                                  review.avatar
                                )}
                              </div>
                              <div>
                                <h4 className="font-medium text-sm text-foreground">{review.name}</h4>
                                <p className="text-xs text-muted-foreground">{review.date}</p>
                              </div>
                            </div>
                            <img src={googleGLogo} alt="Google" className="w-5 h-5" />
                          </div>
                          
                          <div className="flex items-center space-x-2 mb-3">
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            {review.verified && (
                              <div className="w-4 h-4">
                                <img src="/lovable-uploads/7aa446f0-344a-439f-bddf-7de62eff9f75.png" alt="Verified" className="w-full h-full" />
                              </div>
                            )}
                          </div>
                          
                          <p className="text-sm text-foreground leading-relaxed">{review.text}</p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-4 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-8 sm:mb-12">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <Link key={index} to="/booking">
              <Card className="relative overflow-hidden hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2 cursor-pointer">
                {service.isRecommended && (
                  <Badge className="absolute top-2 sm:top-4 right-2 sm:right-4 z-10 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs sm:text-lg px-2 sm:px-4 py-1 sm:py-2 font-bold shadow-lg animate-pulse">
                    🔥 RECOMMENDED
                  </Badge>
                )}
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover object-[center_20%] transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-2 sm:mb-3">{service.title}</h3>
                  <p className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-3 sm:mb-4">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg sm:text-xl font-bold text-primary">{service.price}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-secondary/20 py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-8 sm:mb-12">What Makes Us Different?</h2>
          <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-service overflow-hidden">
            
            {/* Desktop Table View */}
            <div className="hidden sm:block">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      <th className="text-left p-3 sm:p-4 text-sm sm:text-lg font-semibold">Benefits</th>
                      <th className="text-center p-3 sm:p-4 text-sm sm:text-lg font-semibold">TidyStar Cleaning</th>
                      <th className="text-center p-3 sm:p-4 text-sm sm:text-lg font-semibold">Standard Cleaning Companies</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-secondary/10" : "bg-background"}>
                        <td className="p-3 sm:p-4 text-sm sm:text-lg font-medium">{row.benefit}</td>
                        <td className="p-3 sm:p-4 text-center">
                          {row.tidyStar ? (
                            <Check className="w-5 h-5 sm:w-6 sm:h-6 text-accent mx-auto" />
                          ) : (
                            <X className="w-5 h-5 sm:w-6 sm:h-6 text-destructive mx-auto" />
                          )}
                        </td>
                        <td className="p-3 sm:p-4 text-center">
                          {row.standard ? (
                            <Check className="w-5 h-5 sm:w-6 sm:h-6 text-accent mx-auto" />
                          ) : (
                            <X className="w-5 h-5 sm:w-6 sm:h-6 text-destructive mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card View */}
            <div className="sm:hidden">
              <div className="bg-primary text-primary-foreground p-4 text-center">
                <h3 className="text-lg font-semibold">Benefits Comparison</h3>
              </div>
              <div className="space-y-4 p-4">
                {comparisonData.map((row, index) => (
                  <div key={index} className="bg-secondary/10 rounded-lg p-4">
                    <h4 className="font-medium text-sm mb-3 text-center">{row.benefit}</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-xs font-semibold text-muted-foreground mb-2">TidyStar</div>
                        {row.tidyStar ? (
                          <Check className="w-6 h-6 text-accent mx-auto" />
                        ) : (
                          <X className="w-6 h-6 text-destructive mx-auto" />
                        )}
                      </div>
                      <div className="text-center">
                        <div className="text-xs font-semibold text-muted-foreground mb-2">Standard</div>
                        {row.standard ? (
                          <Check className="w-6 h-6 text-accent mx-auto" />
                        ) : (
                          <X className="w-6 h-6 text-destructive mx-auto" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - After What Makes Us Different */}
      <section className="bg-gradient-to-r from-primary via-primary/95 to-accent py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-primary-foreground mb-4 sm:mb-6">
            Create a customised quote for your cleaning service,<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>then book it online instantly!
          </h2>
          <Button size="lg" className="text-base sm:text-xl px-6 sm:px-8 py-3 sm:py-4 bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 transition-all duration-300 shadow-lg font-bold rounded-lg" asChild>
            <Link to="/booking">Get Your Free Quote Now</Link>
          </Button>
        </div>
      </section>

      {/* How It Works Section and remaining content */}
      <section id="how-it-works" className="container mx-auto px-4 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-8 sm:mb-12">How It Works</h2>
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-10">
          <Accordion type="single" collapsible>
            <AccordionItem value="step1">
              <AccordionTrigger>Step 1: Choose Your Service</AccordionTrigger>
              <AccordionContent>
                Select from our range of cleaning services including general home cleaning, deep cleaning, or end of lease cleaning.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="step2">
              <AccordionTrigger>Step 2: Customize Your Quote</AccordionTrigger>
              <AccordionContent>
                Use our online form to specify your cleaning needs, home size, and preferred date to get a personalized quote.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="step3">
              <AccordionTrigger>Step 3: Book Online</AccordionTrigger>
              <AccordionContent>
                Confirm your booking instantly through our secure online system and receive confirmation via email.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="step4">
              <AccordionTrigger>Step 4: Enjoy a Spotless Home</AccordionTrigger>
              <AccordionContent>
                Our professional cleaners will arrive on time and deliver exceptional cleaning services to your satisfaction.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Service Areas Section */}
      <section id="service-areas" className="bg-secondary/20 py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-8 sm:mb-12">Service Areas</h2>
          <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 text-center text-muted-foreground">
            {serviceAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-4 font-semibold text-primary-foreground">
                {area}
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <img src={sydneyServiceMapImage} alt="Sydney Service Areas Map" className="max-w-full h-auto rounded-lg shadow-lg" />
          </div>
        </div>
      </section>

      {/* Satisfaction Guarantee Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16 text-center">
        <img src={satisfactionBadgeImage} alt="Satisfaction Guarantee Badge" className="mx-auto mb-6 w-24 h-24" />
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">100% Satisfaction Guarantee</h2>
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg sm:text-xl leading-relaxed">
          We stand behind our cleaning services with a 100% satisfaction guarantee. If you’re not happy, we’ll make it right.
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
