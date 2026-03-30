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
import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroQuoteForm from "@/components/HeroQuoteForm";

// Import videos
import heroVideo1 from "@/assets/6496242-uhd_3840_2160_30fps.mp4";
import heroVideo2 from "@/assets/6197071-uhd_3840_2160_25fps.mp4";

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

interface IndexProps {
  suburbName?: string;
}

const Index = ({ suburbName = "Sydney" }: IndexProps = {}) => {
  const [activeTab, setActiveTab] = useState("standard");
  const [activeVideo, setActiveVideo] = useState(0);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  const playNextVideo = useCallback(() => {
    setActiveVideo((prev) => {
      const next = prev === 0 ? 1 : 0;
      const nextVideo = next === 0 ? video1Ref.current : video2Ref.current;
      if (nextVideo) {
        nextVideo.currentTime = 0;
        nextVideo.play();
      }
      const duration = next === 0 ? 5000 : 4000;
      setTimeout(() => playNextVideo(), duration);
      return next;
    });
  }, []);

  useEffect(() => {
    const v1 = video1Ref.current;
    if (v1) {
      v1.currentTime = 0;
      v1.play();
      const timer = setTimeout(() => playNextVideo(), 5000);
      return () => clearTimeout(timer);
    }
  }, [playNextVideo]);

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
      text: `Best cleaning service in ${suburbName}. Great value for money and attention to detail is amazing.`, 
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
      price: "Starts from $129",
      image: generalCleaningImage,
      isRecommended: false,
    },
    {
      title: "Deep Cleaning",
      description: "Our deep cleaning services reach every corner of your home, removing dirt and grime from areas that are often overlooked.",
      price: "Starting from $194",
      image: deepCleaningImage,
      isRecommended: true,
    },
    {
      title: "End of Lease Cleaning",
      description: `End of lease cleaning services in ${suburbName} with a 100% bond back guarantee`,
      price: "Starts from $359",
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
    <div className="min-h-screen bg-background pt-20 sm:pt-24 lg:pt-28">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary">
        {/* Background Videos */}
        <div className="absolute inset-0">
          <video
            ref={video1Ref}
            src={heroVideo1}
            muted
            playsInline
            className="absolute w-full h-full object-cover"
            style={{ opacity: activeVideo === 0 ? 1 : 0, transition: 'opacity 0.8s ease-in-out' }}
          />
          <video
            ref={video2Ref}
            src={heroVideo2}
            muted
            playsInline
            className="absolute w-full h-full object-cover object-bottom"
            style={{ opacity: activeVideo === 1 ? 1 : 0, transition: 'opacity 0.8s ease-in-out' }}
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-primary/60"></div>
        </div>
        
        <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-32 relative overflow-x-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 sm:space-y-10 relative max-w-3xl">
              
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight drop-shadow-lg">
                <span className="text-primary-foreground">The Best</span>
                <br />
                <span className="text-primary-foreground">Cleaning&nbsp;Service</span>
                <br />
                <span className="text-primary-foreground">in <span className="text-accent drop-shadow-lg">
                  {suburbName.split(' ').map((word, idx) => {
                    const isAnd = word.toLowerCase() === 'and';
                    return (
                      <span key={idx} className={isAnd ? "text-primary-foreground" : ""}>
                        {idx > 0 && ' '}{word}
                      </span>
                    );
                  })}
                </span></span>
              </h1>
              
              
              {/* Trust indicators section */}
              <div className="bg-primary/20 backdrop-blur-sm border border-primary-foreground/20 rounded-xl p-4 sm:p-6 mb-6">
                <div className="grid gap-3 sm:gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>
                    <span className="text-primary-foreground font-medium text-sm sm:text-base lg:text-lg">Tidy Star Cleaning - Trusted by 1000+ Tenants in {suburbName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>
                    <span className="text-primary-foreground font-medium text-sm sm:text-base lg:text-lg">100% Satisfaction Guarantee</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>
                    <span className="text-primary-foreground font-medium text-sm sm:text-base lg:text-lg">Professional & Approachable Staff</span>
                  </div>
                </div>
              </div>
              
              
            </div>
            
            {/* Mobile rating badge removed per request */}
            
            {/* Hero Quote Form - positioned beside the hero text */}
            <div className="relative md:justify-self-end mt-8 md:mt-0">
              <HeroQuoteForm />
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
                <div className="flex text-accent">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  ))}
                  <div className="relative w-4 h-4 sm:w-5 sm:h-5">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 fill-current absolute" />
                    <div className="absolute inset-0 overflow-hidden w-1/2">
                      <Star className="w-4 h-4 sm:w-5 sm:h-5 text-accent fill-current" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Removed review count line per request */}
              <img src={googleTextLogo} alt="Google" className="h-6 sm:h-8 mx-auto" loading="eager" decoding="async" />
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
                                  <img src={review.profileImage} alt={review.name} className="w-full h-full object-cover rounded-full" loading="lazy" decoding="async" />
                                ) : (
                                  review.avatar
                                )}
                              </div>
                              <div>
                                <h4 className="font-medium text-sm text-foreground">{review.name}</h4>
                                <p className="text-xs text-muted-foreground">{review.date}</p>
                              </div>
                            </div>
                            <img src={googleGLogo} alt="Google" className="w-5 h-5" loading="lazy" decoding="async" />
                          </div>
                          
                          <div className="flex items-center space-x-2 mb-3">
                            <div className="flex text-accent">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            {review.verified && (
                              <div className="w-4 h-4">
                                <img src="/lovable-uploads/7aa446f0-344a-439f-bddf-7de62eff9f75.png" alt="Verified" className="w-full h-full" loading="lazy" decoding="async" />
                              </div>
                            )}
                          </div>
                          
                          <p className="text-sm text-foreground leading-relaxed">{review.text}</p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                  {/* Second set for seamless loop */}
                  {reviews.map((review, index) => (
                    <div key={`duplicate-${index}`} className="flex-shrink-0 w-64 sm:w-72">
                      <Card className="p-3 sm:p-4 h-full shadow-sm border border-gray-200">
                        <CardContent className="p-0">
                          <div className="flex items-start justify-between mb-2 sm:mb-3">
                            <div className="flex items-center space-x-2 sm:space-x-3">
                              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm`} style={index === 0 ? {} : { backgroundColor: review.avatarBg }}>
                                {index === 0 ? (
                                  <img src={review.profileImage} alt={review.name} className="w-full h-full object-cover rounded-full" loading="lazy" decoding="async" />
                                ) : (
                                  review.avatar
                                )}
                              </div>
                              <div>
                                <h4 className="font-medium text-sm text-foreground">{review.name}</h4>
                                <p className="text-xs text-muted-foreground">{review.date}</p>
                              </div>
                            </div>
                            <img src={googleGLogo} alt="Google" className="w-5 h-5" loading="lazy" decoding="async" />
                          </div>
                          
                          <div className="flex items-center space-x-2 mb-3">
                            <div className="flex text-accent">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            {review.verified && (
                              <div className="w-4 h-4">
                                <img src="/lovable-uploads/7aa446f0-344a-439f-bddf-7de62eff9f75.png" alt="Verified" className="w-full h-full" loading="lazy" decoding="async" />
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
                                  <img src={review.profileImage} alt={review.name} className="w-full h-full object-cover rounded-full" loading="lazy" decoding="async" />
                                ) : (
                                  review.avatar
                                )}
                              </div>
                              <div>
                                <h4 className="font-medium text-sm text-foreground">{review.name}</h4>
                                <p className="text-xs text-muted-foreground">{review.date}</p>
                              </div>
                            </div>
                            <img src={googleGLogo} alt="Google" className="w-5 h-5" loading="lazy" decoding="async" />
                          </div>
                          
                          <div className="flex items-center space-x-2 mb-3">
                            <div className="flex text-accent">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            {review.verified && (
                              <div className="w-4 h-4">
                                <img src="/lovable-uploads/7aa446f0-344a-439f-bddf-7de62eff9f75.png" alt="Verified" className="w-full h-full" loading="lazy" decoding="async" />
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
            <Card key={index} className="relative overflow-hidden hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2 cursor-pointer" onClick={() => window.location.href = '/booking'}>
              {service.isRecommended && (
                <Badge className="absolute top-2 sm:top-4 right-2 sm:right-4 z-10 bg-accent text-accent-foreground text-xs sm:text-lg px-2 sm:px-4 py-1 sm:py-2 font-bold shadow-lg animate-pulse">
                  🔥 RECOMMENDED
                </Badge>
              )}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover object-[center_20%] transition-transform duration-300 hover:scale-105"
                  loading="lazy"
                  decoding="async"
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
          <Button size="lg" className="text-base sm:text-xl px-6 sm:px-8 py-3 sm:py-4 bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-all duration-300 shadow-lg font-bold rounded-lg" asChild>
            <Link to="/booking">Book My Clean</Link>
          </Button>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-6">How it Works</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            When you book your cleaning service in {suburbName} online, our system calculates the size of your home using the number of bedrooms and bathrooms. You can then customise your service with optional extras and we&apos;ll estimate the amount of work required.
          </p>
        </div>

        <div className="space-y-16">
          {/* Step 1 */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="lg:order-1 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  1
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold">Select a cleaning service type, then enter information about your home</h3>
              </div>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-left text-primary hover:text-primary/80">
                    We use this information to estimate the overall size of the property (read more)
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground space-y-4">
                    <p>
                      First, select the type of service you need, then enter information like the number of bedrooms and bathrooms in your home so we can estimate the overall size of the property. Please also let us know if you have a laundry and how many stories the property has.
                    </p>
                    <p>
                      For an accurate quote, please add another &apos;bathroom&apos; if you also have a separate toilet (powder room). Also, add an extra &apos;bedroom&apos; if you have a study/office/rumpus room etc.
                    </p>
                    <p>
                      Following these instructions will help us to more accurately calculate the overall size of your home so we can give it a thorough clean.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
            <div className="lg:order-2">
              <img 
                src="/lovable-uploads/51bfd66f-03c3-4e8c-843d-42671edaea75.png"
                alt="Select cleaning service type and home information"
              />
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="lg:order-1 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  2
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold">Add extras to customise your cleaning service</h3>
              </div>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-left text-primary hover:text-primary/80">
                    Need more than a general clean or a basic bond cleaning service? (read more)
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground space-y-4">
                    <p>
                      If you need to add anything on top of our general apartment or house cleaning service, or bond cleaning service, simply select the extras you need.
                    </p>
                    <p>
                      You can choose from oven cleaning, fridge interior cleaning, window cleaning, blind cleaning, balcony cleaning, changing of bedsheets, carpet steam cleaning, and many more.
                    </p>
                    <p>
                      If you need an end of lease cleaning service, make sure you check your rental agreement to determine which extras you&apos;ll need to have done in order to get your bond back.
                    </p>
                    <p>
                      If you need something that&apos;s not shown in the extras section, simply contact us and we can process the booking for you (e.g. post construction or post renovation cleaning).
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
            <div className="lg:order-2">
              <img 
                src="/lovable-uploads/baa4bec1-bd5b-4678-984d-00ff13269a2c.png"
                alt="Add extras to customise your cleaning service"
              />
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="lg:order-1 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  3
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold">Choose the frequency of your service</h3>
              </div>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-left text-primary hover:text-primary/80">
                    Choose a once-off clean or get discounts for recurring cleans (read more)
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground space-y-4">
                    <p>
                      Once-off home cleaning services are charged at full price but regular cleans get you a discount for being a loyal customer.
                    </p>
                    <p className="font-semibold text-accent">
                      Get 20% off weekly home cleaning or 15% off fortnightly home cleaning!
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
            <div className="lg:order-2">
              <img 
                src="/lovable-uploads/cc97b284-dba5-4965-bf06-529d64828341.png"
                alt="Choose the frequency of your service"
              />
            </div>
          </div>
        </div>
      </section>

      {/* General Home Cleaning Section */}
      <section className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center mb-6">
              <div className="p-3 bg-primary/10 rounded-full">
                <img src="/lovable-uploads/520cddf8-6493-4dd0-a2c7-d9053b8a89cb.png" alt="General Clean" className="w-10 h-10" loading="lazy" decoding="async" />
              </div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">General Home Cleaning</h2>
            <p className="text-2xl text-muted-foreground mb-16 font-medium">
              All general residential cleaning services in {suburbName} include the following:
            </p>
          
            {/* Simple Grid Layout */}
            <div className="grid md:grid-cols-2 gap-12 mb-16 text-left">
              <div className="space-y-8">
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/177ce7eb-66ca-4077-b4ad-b885a7f2c6b1.png" alt="Kitchen" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Kitchen
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Clean stove and oven exteriors, sanitise splash-back and bench-top, stack dishwasher, clean sinks and taps, wipe down cabinet and appliance exteriors, clean microwave, and mop floor.
                  </p>
                </div>
                
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/46bd0414-e98c-4f13-9adf-6edb2dad264f.png" alt="Bedrooms & Living Areas" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Bedrooms & Living Areas
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Tidy beds, dust and wipe down furniture, dust and dry wipe electronics, tidy up shoes, toys and clothing, clean floors.
                  </p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/5f6fde4d-07c0-4540-9443-d1eafe15df2a.png" alt="Bathrooms & Laundry" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Bathrooms & Laundry
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Clean and sanitise bathtub, shower, shower screen, and recess, scrub and sanitise toilets, polish sinks and taps, clean mirrors and cabinet exteriors, mop and sanitise floor.
                  </p>
                </div>
                
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/76b18715-b3e4-45e3-ac4a-f2c3db3ae095.png" alt="All Rooms" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    All Rooms
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Dusting, vacuuming carpets, sweeping and mopping floorboards and tiles, clean mirrors, and empty rubbish bins.
                  </p>
                </div>
              </div>
            </div>

          {/* Optional Extras - Simple List */}
          <div className="border-t pt-16">
            <div className="flex items-center justify-center mb-4">
                <img src="/lovable-uploads/4726f548-05ad-433c-95fc-4aa9d2d7bc8b.png" alt="Extras" className="w-9 h-9 mr-2" loading="lazy" decoding="async" />
              <h3 className="text-3xl font-bold text-primary">Optional Extras</h3>
            </div>
            <p className="text-lg text-muted-foreground mb-12 text-center">
              Add extras and customise your cleaning service to meet your needs:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 text-left max-w-5xl mx-auto">
              <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/4726f548-05ad-433c-95fc-4aa9d2d7bc8b.png" alt="Deep Cleaning" className="w-6 h-6 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                <div>
                  <h4 className="font-bold text-lg text-primary mb-2">Deep Cleaning</h4>
                <p className="text-muted-foreground">
                  For properties that need a bit of extra attention, our home cleaners will remove built-up dust, and scrub mineral deposits or mould.
                </p>
                </div>
              </div>
              
              <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/e7a9e249-e754-449a-a183-e562543efc85.png" alt="Oven Cleaning" className="w-6 h-6 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                <div>
                  <h4 className="font-bold text-lg text-primary mb-2">Oven Cleaning</h4>
                <p className="text-muted-foreground">
                  Need the oven cleaned? We can clean the inside of the oven, including the oven trays and oven racks.
                </p>
                </div>
              </div>
              
              <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/ac6f1a79-771d-4d79-b33a-5784419d88b3.png" alt="Changing Bedsheets" className="w-6 h-6 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                <div>
                  <h4 className="font-bold text-lg text-primary mb-2">Changing Bedsheets</h4>
                <p className="text-muted-foreground">
                  Want your cleaners to change your bedsheets too? No worries, there's an extra for that too.
                </p>
                </div>
              </div>
              
              <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/5d746d37-4048-47d7-a05d-b5d04e9c86c6.png" alt="Sliding Glass Doors" className="w-6 h-6 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                <div>
                  <h4 className="font-bold text-lg text-primary mb-2">Sliding Glass Doors</h4>
                <p className="text-muted-foreground">
                  If you need window cleaning, then you may also need cleaning of glass doors.
                </p>
                </div>
              </div>
              
              <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/27360c90-5161-4d0f-a91a-51b322c50a31.png" alt="Window Interiors" className="w-6 h-6 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                <div>
                  <h4 className="font-bold text-lg text-primary mb-2">Window Interiors</h4>
                <p className="text-muted-foreground">
                  Streak-free cleaning of window interiors, tracks, and windows sills. Add interiors and exteriors of glass doors as well if required.
                </p>
                </div>
              </div>
              
              <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/99788c32-4c37-42c0-abcf-268eee38195f.png" alt="Blind Cleaning" className="w-6 h-6 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                <div>
                  <h4 className="font-bold text-lg text-primary mb-2">Blind Cleaning</h4>
                <p className="text-muted-foreground">
                  Got blinds on your windows that need to be cleaned? Simply add the blind cleaning extra to your domestic cleaning service and tell us how many blinds you have.
                </p>
                </div>
              </div>
              
              <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/42a2ba34-c494-485a-a10c-866cdd631131.png" alt="Balcony/Deck/Patio Cleaning" className="w-6 h-6 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                <div>
                  <h4 className="font-bold text-lg text-primary mb-2">Balcony/Deck/Patio Cleaning</h4>
                <p className="text-muted-foreground">
                  Got a balcony, deck, patio, or veranda? Customise your service and we can clean that for you too.
                </p>
                </div>
              </div>
              
              <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/42a2ba34-c494-485a-a10c-866cdd631131.png" alt="Garage Sweep & Tidy" className="w-6 h-6 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                <div>
                  <h4 className="font-bold text-lg text-primary mb-2">Garage Sweep & Tidy</h4>
                <p className="text-muted-foreground">
                  Feel like spring cleaning your home? Our domestic cleaners can even sweep out and tidy your garage.
                </p>
                </div>
              </div>
            </div>
            
            {/* CTA Button */}
            <div className="text-center mt-12">
              <Button size="lg" className="text-2xl px-12 py-6 bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-all duration-300 shadow-lg font-bold rounded-xl" asChild>
                <Link to="/booking">Book My Clean</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* End of Lease Cleaning Section */}
      <section className="bg-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center mb-6">
              <div className="p-3 bg-primary/10 rounded-full">
                <img src="/lovable-uploads/5410d5ea-434c-4c92-82dc-66b657a9fb52.png" alt="End of Lease" className="w-10 h-10" loading="lazy" decoding="async" />
              </div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">End of Lease (Bond) Cleaning</h2>
            <p className="text-2xl text-muted-foreground mb-16 font-medium">
              Our bond cleaning AKA end of lease cleaning service will include the following:
            </p>
            
            {/* Main Services Grid */}
            <div className="grid md:grid-cols-2 gap-12 mb-16 text-left">
              <div className="space-y-8">
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/177ce7eb-66ca-4077-b4ad-b885a7f2c6b1.png" alt="Kitchen" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Kitchen
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Thorough cleaning of kitchens, including sinks, taps, benches, splashback, stove, range hood, and cupboards.
                  </p>
                </div>
                
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/e7a9e249-e754-449a-a183-e562543efc85.png" alt="Oven Cleaning" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Oven Cleaning
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    The inside of the oven will be cleaned, including the oven trays and oven racks.
                  </p>
                </div>
                
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/27360c90-5161-4d0f-a91a-51b322c50a31.png" alt="Windows & Glass Doors" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Windows Interiors and Glass Doors
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Includes some time for window cleaning: interior glass, tracks, and window sills, plus inside and outside of 1 set of glass doors.
                  </p>
                </div>
                
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/9b5787f1-366f-460f-9524-850258d3a0ec.png" alt="Plus More" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Plus More
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    We'll take care of the details your agent expects, like cleaning your rangehood, skirting boards, cornices, switches, power points, extractor fans, light fittings, door handles, and more.
                  </p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/76b18715-b3e4-45e3-ac4a-f2c3db3ae095.png" alt="All Rooms" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Thorough Cleaning of All Rooms
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Thorough cleaning of bedrooms, living rooms, dining rooms, and all floors.
                  </p>
                </div>
                
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/5f6fde4d-07c0-4540-9443-d1eafe15df2a.png" alt="Bathrooms & Laundry" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Bathrooms and Laundry
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Thorough cleaning of bathrooms and laundry, including sinks, taps, benches, bathtub, shower screen, mirrors and floors.
                  </p>
                </div>
                
                <div className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                    <img src="/lovable-uploads/a1f17203-154b-4b93-98e3-f952b1b634ad.png" alt="Cupboards & Drawers" className="w-10 h-10 mr-3" loading="lazy" decoding="async" />
                    Interiors of Cupboards and Drawers
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Interiors of cupboards and drawers in the kitchen, bathrooms, and bedrooms will be wiped clean.
                  </p>
                </div>
              </div>
            </div>

            {/* Optional Extras */}
            <div className="border-t pt-16">
              <div className="flex items-center justify-center mb-4">
                <img src="/lovable-uploads/4726f548-05ad-433c-95fc-4aa9d2d7bc8b.png" alt="Extras" className="w-9 h-9 mr-2" loading="lazy" decoding="async" />
                <h3 className="text-3xl font-bold text-primary">Optional Extras</h3>
              </div>
              <p className="text-lg text-muted-foreground mb-12 text-center">
                Add extras and customise your end of lease cleaning service to meet your needs:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 text-left max-w-5xl mx-auto">
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/4dc7e5fd-c47b-4742-bdbe-ea5315ed566a.png" alt="Carpet Steam Cleaning" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Carpet Steam Cleaning</h4>
                  <p className="text-muted-foreground">
                    Select the number of areas that need carpet steam cleaning cleaning and our end of lease cleaners will add it to their list.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/aa5c047c-4f24-454a-803c-ee109b47e4db.png" alt="Wall Washing" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Wall Washing</h4>
                  <p className="text-muted-foreground">
                    If your walls need washing, we'll gladly invest up to a 1 hour extra on this task. We'lll let you know if more time is needed. Doesn't include skirting boards.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/99788c32-4c37-42c0-abcf-268eee38195f.png" alt="Blind Cleaning" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Blind Cleaning</h4>
                  <p className="text-muted-foreground">
                    Do you need the blinds to be cleaned? Add this extra to your order for thorough blind cleaning.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/62742e78-4485-4924-b7ee-accf5b690676.png" alt="Tumble Dryer Cleaning" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Tumble Dryer Cleaning</h4>
                  <p className="text-muted-foreground">
                    Is there a tumbler dryer in need of a thorough scrub? We will clean tumbler dryers for you in a matter of minutes. Add this extra to your bundle and we'll get right on it.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/4726f548-05ad-433c-95fc-4aa9d2d7bc8b.png" alt="Deep Cleaning" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Deep Cleaning</h4>
                  <p className="text-muted-foreground">
                    If your property requires additional attention, simply include this extra service to ensure our bond cleaners have ample time to address all your needs.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/4f37f118-6180-45f8-a06b-27b9cb6f7e70.png" alt="Flea Treatment" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">End of Lease Flea Treatment (pest control)</h4>
                  <p className="text-muted-foreground">
                    If pets resided in your rental property, a pest control certificate confirming completion of flea treatment is required. Add it to your order and we'll provide the treatment.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/42a2ba34-c494-485a-a10c-866cdd631131.png" alt="Garage Sweep & Tidy" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Garage Sweep & Tidy</h4>
                  <p className="text-muted-foreground">
                    Does your garage need a little bit of sprucing up? Our professionals will sweep and tidy up your garage too. Just make sure you select the number of car spots in your garage.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/c9110605-cdb9-48eb-be4f-2dc20fade7f4.png" alt="Fridge Interior" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Fridge Interior</h4>
                  <p className="text-muted-foreground">
                    Add fridge interior cleaning to your cleaning order and we'll make sure your fridge is squeaky clean for the next tenant to use it carefree.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/423350d3-6551-4baf-96d8-c0e8823fc17a.png" alt="Dishwasher Interior" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Dishwasher Interior</h4>
                  <p className="text-muted-foreground">
                    Tidy Star Cleaning is here to offer additional dishwasher cleaning service. We'll make sure the doors and linings are cared for, after you add this extra to your order.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                <img src="/lovable-uploads/5d746d37-4048-47d7-a05d-b5d04e9c86c6.png" alt="Sliding Glass Doors" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Sliding Glass Doors</h4>
                  <p className="text-muted-foreground">
                    Should you possess multiple sets of glass doors, kindly inform us of the quantity needing cleaning. We'll diligently clean both the interior and exterior surfaces of the glass doors, along with their tracks, guaranteeing an exhaustive and meticulous cleaning service.
                  </p>
                  </div>
                </div>
                
                <div className="flex bg-card rounded-lg p-6 border hover:shadow-sm transition-shadow">
                  <img src="/lovable-uploads/42a2ba34-c494-485a-a10c-866cdd631131.png" alt="Balcony/Deck/Patio Cleaning" className="w-8 h-8 mt-1 mr-3 flex-shrink-0" loading="lazy" decoding="async" />
                  <div>
                    <h4 className="font-bold text-lg text-primary mb-2">Balcony/Deck/Patio Cleaning</h4>
                    <p className="text-muted-foreground">
                      Don't worry about your balcony, deck, or patio because we will pay attention to those areas too if you add them to your initial order. Don't forget to tell us the number of areas you'd like to be cleaned.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* CTA Button */}
            <div className="text-center mt-12">
              <Button size="lg" className="text-2xl px-12 py-6 bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-all duration-300 shadow-lg font-bold rounded-xl" asChild>
                <Link to="/booking">Book My Clean</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section 2 */}
      <section className="bg-gradient-to-r from-primary via-primary/95 to-accent py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-primary-foreground">
            Try us out today for a cleaning service in {suburbName} that guarantees a{' '}
            <span className="text-accent">TidyStar</span> experience
          </h2>
          <Button size="lg" className="text-xl px-8 py-4 bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-all duration-300 shadow-lg font-bold rounded-lg" asChild>
            <Link to="/booking">Book My Clean</Link>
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

      {/* Service Areas - only show on main Sydney page */}
      {suburbName === "Sydney" && (
        <section id="areas" className="bg-secondary/20 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-center mb-6">Areas We Service</h2>
            <p className="text-lg text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
              TidyStar Cleaning provides home cleaning services to most of Sydney. The map below shows the areas of Sydney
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
      )}

      {/* FAQ Section */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              
              <AccordionItem value="item-1" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                  How can I get a quote for a cleaning service in {suburbName}?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Getting a quote is simple - just click "Quote Me" and complete our booking form. Our system automatically calculates your quote based on your home's size and specific cleaning needs. We determine your home's size using the number of bedrooms and bathrooms, and you can add optional extras to customize the service beyond a standard clean.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                  Will you provide equipment?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Yes, our {suburbName} cleaning professionals bring all necessary equipment and cleaning products at no extra cost. If you prefer us to use your own equipment or specific products (including eco-friendly or organic options), just let the cleaners know when they arrive - they'll be happy to accommodate your preferences.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                  How long will it take to clean my home?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Cleaning time varies based on your home's size and selected services. Our system calculates the time needed using your bedroom and bathroom count, plus any additional services you've chosen. While time estimates don't appear during online booking, they're used for administrative planning and we can provide them upon request.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                  Do I have to be home when the cleaners come?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  No, you don't need to be present. Many {suburbName} clients provide a key to our cleaners, allowing them to enjoy their free time elsewhere. All our cleaning professionals undergo thorough background checks for your peace of mind.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                  How can I book a cleaning service in {suburbName}?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Booking is straightforward: complete our online form with your cleaning requirements, enter your payment details, and click "book." We'll match you with experienced {suburbName} cleaning professionals and send an email confirmation of your booking.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                  When are the cleaners available to come?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Our extensive network of {suburbName} cleaners means we have availability most days and times. If you can select a time slot online, it's almost certainly available. For the fastest match with available cleaners, please indicate if your preferred day or time is flexible when booking.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                  How many cleaners will come to my home?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  The team size depends on your location, requested time, and job duration. Most services include at least two cleaners. Smaller jobs (2-3 hours) may have one cleaner, while larger jobs (over 3 hours) typically have a minimum of two team members.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-primary hover:no-underline">
                  How do I pay for my cleaning services?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Your card details are securely encrypted and stored when you book - even our staff cannot access them. We only charge your card after your cleaning service is successfully completed.
                </AccordionContent>
              </AccordionItem>

            </Accordion>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;