import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Star, Check, Phone, CalendarDays, X } from "lucide-react";
import trustGoogleReviews from "@/assets/logo/1.png";
import trustSydneyBred from "@/assets/logo/2.png";
import trustYearsExp from "@/assets/logo/3.png";
import trustFamilyOwned from "@/assets/logo/4.png";
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroQuoteForm from "@/components/HeroQuoteForm";

// Import images
import heroBgImage from "@/assets/Generated Image March 31, 2026 - 1_05PM.jpg";
import heroImage from "/lovable-uploads/f95aaec9-9081-472d-8441-55ad3aa6ff51.png";
import ba1b from "@/assets/before and after/1b.png";
import ba1a from "@/assets/before and after/1a.png";
import ba2b from "@/assets/before and after/2b.png";
import ba2a from "@/assets/before and after/2a.png";
import ba3b from "@/assets/before and after/3b.png";
import ba3a from "@/assets/before and after/3a.png";
import ba4 from "@/assets/before and after/4b&a.png";
import ba5b from "@/assets/before and after/5b.png";
import ba5a from "@/assets/before and after/5a.png";
import ba6 from "@/assets/before and after/6ba.png";
import ba22b from "@/assets/before and after/22b.png";
import ba22a from "@/assets/before and after/22a.png";
import baOvenBefore from "@/assets/before and after/before oven.png";
import teamPhoto from "@/assets/team photo/group.png";
import teamP1 from "@/assets/team photo/p1.png";
import teamP2 from "@/assets/team photo/p2.png";
import teamP3 from "@/assets/team photo/p3.png";
import teamP4 from "@/assets/team photo/p4.png";
import endOfLeaseImage from "@/assets/end-of-lease-clean-room.jpg";
const generalCleaningImage = "/lovable-uploads/379cf469-f7bc-42da-9f5d-b84d9c949344.png";
const deepCleaningImage = "/lovable-uploads/8b75347e-d91b-46a1-bbfd-ded446d4b356.png";
import checklistLiving from "@/assets/diff areas/living.webp";
import checklistKitchen from "@/assets/diff areas/kitchen.webp";
import checklistBedroom from "@/assets/diff areas/bedroom.webp";
import checklistBathroom from "@/assets/diff areas/bathroom.webp";
const googleGLogo = "/lovable-uploads/62f09e6e-dfbb-477d-9d96-884f48b77d99.png";
const googleTextLogo = "/lovable-uploads/83aa7a0b-cc33-4b7b-98cc-f881f45f6654.png";
const satisfactionBadgeImage = "/lovable-uploads/721857a0-8cbc-420b-8eb8-a177304fd16c.png";

interface IndexProps {
  suburbName?: string;
  bookingLink?: string;
  bookingText?: string;
}

const Index = ({ suburbName = "Sydney", bookingLink = "/booking", bookingText = "Book My Clean" }: IndexProps = {}) => {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const openQuote = () => setIsQuoteOpen(true);
  const isHashLink = bookingLink.startsWith("#");

  const handleHashClick = (e: React.MouseEvent) => {
    if (isHashLink) {
      e.preventDefault();
      const el = document.getElementById(bookingLink.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const reviews = [
    {
      name: "Emma Richardson",
      text: "The walls and baseboards were covered in grime from years of buildup. They left everything spotless, like a brand new home!",
      rating: 5,
      date: "18/11/2024",
      avatar: "E",
      verified: true,
      avatarBg: "#26A69A",
      beforeImage: ba1b,
      afterImage: ba1a,
    },
    {
      name: "Daniel Park",
      text: "The rangehood was absolutely caked in grease. They cleaned it back to stainless steel. Couldn't believe it was the same one!",
      rating: 5,
      date: "02/11/2024",
      avatar: "D",
      verified: true,
      avatarBg: "#7B1FA2",
      beforeImage: ba2b,
      afterImage: ba2a,
    },
    {
      name: "Rachel Nguyen",
      text: "End of lease clean was incredible. The floors were filthy and they left them absolutely spotless. Got my full bond back!",
      rating: 5,
      date: "25/10/2024",
      avatar: "R",
      verified: true,
      avatarBg: "#D81B60",
      beforeImage: ba3b,
      afterImage: ba3a,
    },
    {
      name: "Tom Bradley",
      text: "The stovetop hadn't been properly cleaned in months. They made it look factory new. Amazing attention to detail.",
      rating: 5,
      date: "12/11/2024",
      avatar: "T",
      verified: true,
      avatarBg: "#00897B",
      singleImage: ba4,
    },
    {
      name: "Chloe Watts",
      text: "The sink had mould and mildew all over the surface. They treated it properly and got it completely clean again. Looks brand new!",
      rating: 5,
      date: "08/11/2024",
      avatar: "C",
      verified: true,
      avatarBg: "#5C6BC0",
      beforeImage: ba5b,
      afterImage: ba5a,
    },
    {
      name: "Liam Foster",
      text: "Had the carpets steam cleaned and they came up amazing. You can see the difference straight away. Will definitely book again!",
      rating: 5,
      date: "01/11/2024",
      avatar: "L",
      verified: true,
      avatarBg: "#F4511E",
      singleImage: ba6,
    },
  ];

  const services = [
    {
      title: "General Clean",
      price: "Starts from $152",
      description: "Great for homes looking for a touch up clean. Recommended if your home is regularly cleaned & maintained.",
      image: generalCleaningImage,
      includes: null,
      items: ["Bedrooms", "Bathrooms", "Kitchen", "Living/Dining", "Vacuuming", "Mopping", "Dusting", "Tidying"],
      isRecommended: false,
    },
    {
      title: "Deep Clean",
      price: "Starts from $232",
      description: "Recommended if your home has not been professionally cleaned in over 30 days. And for first-time visits, to get your home prepared for ongoing maintenance.",
      image: deepCleaningImage,
      includes: "Includes everything in the General Clean PLUS...",
      items: ["Skirting Boards", "Dust Cornices", "Window Frames*", "Window Ledges*", "Remove Cobwebs", "Doors / Frames"],
      isRecommended: true,
    },
    {
      title: "End Of Lease",
      price: "Starts from $350",
      description: "Recommended if you're moving out of a rental property and need your bond back. And for landlords looking to put their property on the market.",
      image: endOfLeaseImage,
      includes: "Includes everything in the General & Deep Clean PLUS...",
      items: ["Inside Windows", "Inside Oven", "Inside Cupboards", "Wall Spot Cleaning", "Range-Hood"],
      isRecommended: false,
    },
  ];

  const checklistData = [
    {
      title: "Living Rooms & Common Areas",
      image: checklistLiving,
      items: ["Empty bin(s)", "Vacuum and mop all floors", "Dust and wipe down all surfaces", "Clean cobwebs", "Wipe table-tops", "Dust furniture", "Clean window ledges", "Quick de-clutter of floors", "Clean light switches and doorknobs", "Clean hallways, staircases", "Wipe down appliances"],
    },
    {
      title: "Kitchen",
      image: checklistKitchen,
      items: ["Empty bin(s)", "Vacuum and mop all floors", "Dust and wipe down all surfaces", "Wipe down outside of appliances", "Wet wipe outside fridge", "Wipe down outside of oven", "Clean outside of cabinets & drawers", "Clean inside & outside of microwave", "Clean stove top and burners", "Clean countertops", "Clean sink"],
    },
    {
      title: "Bedrooms",
      image: checklistBedroom,
      items: ["De-clutter of floors", "Make beds (upon request)", "Wipe tabletops", "Empty bin(s)", "Vacuum and mop all floors", "Dust all surfaces"],
    },
    {
      title: "Bathrooms",
      image: checklistBathroom,
      items: ["Clean all surfaces", "Scrub toilets", "Empty bin(s)", "Clean mirrors", "Clean countertops and sinks", "Clean cabinets and drawers (outside)", "Rinse and wipe bathtubs and shower"],
    },
  ];

  const serviceAreas = [
    "The Hills District", "North Shore", "Northern Beaches", "Macquarie and Ryde",
    "The Inner West", "Canterbury & Bankstown", "Bayside", "Eastern Suburbs",
    "Parramatta Region", "Greater Western Sydney", "Sutherland Shire",
    "South Western Sydney", "South Sydney", "Sydney CBD"
  ];

  return (
    <div className="min-h-screen bg-background pt-28 sm:pt-32 lg:pt-36">
      <Header bookingLink={bookingLink} bookingText={bookingText} />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image - no overlay, just the image */}
        <div className="absolute inset-0">
          <img
            src={heroBgImage}
            alt=""
            className="absolute w-full h-full object-cover object-top sm:object-[center_15%]"
          />
          {/* Subtle dark gradient for text readability */}
          <div className="absolute inset-0 bg-black/50 sm:bg-transparent sm:bg-gradient-to-r sm:from-black/60 sm:via-black/40 sm:to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 py-16 sm:py-20 lg:py-32 relative">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">

            {/* Left side - Hero content, centered */}
            <div className="flex-1 text-center lg:text-left space-y-6">

              {/* Satisfaction Guarantee Badge */}
              <div>
                <span className="inline-block bg-accent text-black text-sm sm:text-base font-bold px-6 py-2.5 rounded-full shadow-lg">
                  100% Satisfaction Guarantee
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-none uppercase" style={{ fontFamily: "'Oswald', sans-serif" }}>
                THE MOST RELIABLE CLEANERS IN <span className="text-accent">{suburbName.toUpperCase()}</span>. <br />ON TIME, EVERY TIME
              </h1>

              {/* Trust indicators with green checkmarks */}
              <div className="space-y-3 inline-flex flex-col items-start mx-auto lg:mx-0">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white font-medium text-sm sm:text-base">Only the highest calibre cleaners enter your home</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white font-medium text-sm sm:text-base">Upfront pricing. No hidden fees. No surprises.</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white font-medium text-sm sm:text-base">TidyStar Guarantee™ - Free re-clean until you're satisfied</span>
                </div>
              </div>

              {/* CTA row */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-center lg:justify-start w-full sm:w-auto">
                <a
                  href="tel:0410043321"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-gray-800 font-bold text-xl sm:text-xl uppercase tracking-wide px-6 py-5 sm:pl-8 sm:pr-3 sm:py-3 rounded-full shadow-lg transition-colors"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  CALL NOW 0410 043 321
                  <span className="flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 bg-accent rounded-full">
                    <Phone className="w-5 h-5 text-white" />
                  </span>
                </a>
                <a
                  href="#quote-form"
                  onClick={(e) => { e.preventDefault(); openQuote(); }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-black font-bold text-xl sm:text-xl uppercase tracking-wide px-6 py-5 sm:pl-8 sm:pr-3 sm:py-3 rounded-full shadow-lg transition-colors"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  GET FREE QUOTE
                  <span className="flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 bg-white rounded-full">
                    <CalendarDays className="w-5 h-5 text-accent" />
                  </span>
                </a>
              </div>
            </div>

            {/* Right side - Quote Form */}
            <div id="quote-form" className="w-full lg:w-auto lg:flex-shrink-0">
              <HeroQuoteForm />
            </div>
          </div>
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
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-sm sm:text-base font-semibold text-foreground mb-1">150+ 5 Star Google Reviews</p>
              <img src={googleTextLogo} alt="Google" className="h-6 sm:h-8 mx-auto" loading="eager" decoding="async" />
            </div>
            
            {/* Right side - Reviews carousel */}
            <div className="flex-1">
              <div className="relative overflow-hidden mask-gradient" style={{ touchAction: 'pan-y pinch-zoom' }}>
                <div className="flex animate-slide-infinite gap-3 sm:gap-4 will-change-transform" style={{ width: '300%' }}>
                  {[0, 1, 2].map((setIndex) =>
                    reviews.map((review, index) => {
                      const keyPrefix = setIndex === 0 ? '' : setIndex === 1 ? 'duplicate-' : 'duplicate-2-';
                      return (
                        <div key={`${keyPrefix}${index}`} className="flex-shrink-0 w-64 sm:w-72">
                          <Card className="p-3 sm:p-4 h-full shadow-sm border border-gray-200">
                            <CardContent className="p-0">
                              <div className="flex items-start justify-between mb-2 sm:mb-3">
                                <div className="flex items-center space-x-2 sm:space-x-3">
                                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm" style={review.profileImage ? {} : { backgroundColor: review.avatarBg }}>
                                    {review.profileImage ? (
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

                              {/* Before/After images */}
                              {review.beforeImage && review.afterImage && (
                                <div className="flex gap-1 mt-3 rounded-md overflow-hidden">
                                  <div className="flex-1 relative">
                                    <span className="absolute top-1 left-1 bg-black/70 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded z-10">Before</span>
                                    <img src={review.beforeImage} alt="Before" className="w-full h-28 object-cover rounded" loading="lazy" decoding="async" />
                                  </div>
                                  <div className="flex-1 relative">
                                    <span className="absolute top-1 left-1 bg-accent/90 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded z-10">After</span>
                                    <img src={review.afterImage} alt="After" className="w-full h-28 object-cover rounded" loading="lazy" decoding="async" />
                                  </div>
                                </div>
                              )}

                              {/* Single image */}
                              {review.singleImage && (
                                <div className="mt-3 rounded-md overflow-hidden">
                                  <img src={review.singleImage} alt="Cleaning result" className="w-full h-28 object-cover" loading="lazy" decoding="async" />
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fed Up / Why Choose Us Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-lg sm:text-xl text-foreground mb-6">Fed up with cleaning services who:</p>

          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3">
              <span className="text-lg flex-shrink-0">❌</span>
              <p className="font-bold text-base sm:text-lg">Cancel last minute or don't show up?</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-lg flex-shrink-0">❌</span>
              <p className="font-bold text-base sm:text-lg">Rush through the job and miss the details?</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-lg flex-shrink-0">❌</span>
              <p className="font-bold text-base sm:text-lg">Hit you with hidden fees after the clean?</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-lg flex-shrink-0">❌</span>
              <p className="font-bold text-base sm:text-lg">Send a different cleaner every time?</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-lg flex-shrink-0">❌</span>
              <p className="font-bold text-base sm:text-lg">Won't come back to fix missed spots?</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-lg flex-shrink-0">❌</span>
              <p className="font-bold text-base sm:text-lg">Make you worry about theft or security?</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-lg flex-shrink-0">❌</span>
              <p className="font-bold text-base sm:text-lg">Expect you to supply equipment and products?</p>
            </div>
          </div>

          <p className="text-lg sm:text-xl text-foreground mb-6">When you choose TidyStar, you get:</p>

          <div className="space-y-3 mb-10">
            <div className="flex items-start gap-3">
              <span className="text-lg flex-shrink-0">✅</span>
              <p className="text-base sm:text-lg"><span className="font-bold">Not one theft or security issue</span> in 50,000+ cleans</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg flex-shrink-0">✅</span>
              <p className="text-base sm:text-lg"><span className="font-bold">Every cleaner passes our 5-step vetting process</span> - police check, ID verification, reference checks, in-person interview, and a supervised trial clean before they ever step into your home</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg flex-shrink-0">✅</span>
              <p className="text-base sm:text-lg"><span className="font-bold">Every cleaner personally interviewed</span> and reference-checked</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg flex-shrink-0">✅</span>
              <p className="text-base sm:text-lg"><span className="font-bold">Same trusted cleaner every time</span> - They know your home and preferences</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg flex-shrink-0">✅</span>
              <p className="text-base sm:text-lg"><span className="font-bold">Free re-clean guarantee</span> - Not happy? We come back and fix it, no charge</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg flex-shrink-0">✅</span>
              <p className="text-base sm:text-lg"><span className="font-bold">Our cleaners are paid above industry standard</span> - because well-paid cleaners take real pride in their work and treat your home like their own</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg flex-shrink-0">✅</span>
              <p className="text-base sm:text-lg"><span className="font-bold">Everything supplied</span> - We bring all equipment and products</p>
            </div>
          </div>

          <p className="text-base sm:text-lg text-foreground mb-8">
            Ready to see the difference a proper clean makes? It's just one phone call away. Over 40 years. Hundreds of homes. Thousands of happy customers. One promise: Your home will be spotless, on time, every time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:0410043321"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-black font-bold text-lg sm:text-xl uppercase tracking-wide px-8 py-4 rounded-lg shadow-lg transition-colors"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Call Now: 0410 043 321
            </a>
            <a
              href="#quote-form"
              onClick={(e) => { e.preventDefault(); openQuote(); }}
              className="w-full sm:w-auto inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-black font-bold text-lg sm:text-xl uppercase tracking-wide px-8 py-4 rounded-lg shadow-lg transition-colors"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Get a Free Quote Now
            </a>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-center mb-10 uppercase tracking-wide" style={{ fontFamily: "'Oswald', sans-serif" }}>
            Join 50,000+ Sydney Families Who Chose the Smarter Way to Clean
          </h2>
          <div className="flex flex-col items-center gap-10 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-10 max-w-4xl mx-auto">
            {[
              { img: trustGoogleReviews, label: "5 Stars Google Reviews" },
              { img: trustSydneyBred, label: "Sydney Owned & Operated" },
              { img: trustYearsExp, label: "40+ Years Experience" },
              { img: trustFamilyOwned, label: "Family Owned & Operated" },
            ].map((badge, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <img src={badge.img} alt={badge.label} className="w-28 h-28 sm:w-32 sm:h-32 object-contain mb-3" loading="lazy" decoding="async" />
                <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide" style={{ fontFamily: "'Oswald', sans-serif" }}>{badge.label}</h3>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              className="bg-accent hover:bg-accent/90 text-black font-bold text-lg uppercase tracking-wide px-10 py-4 rounded-lg shadow-lg"
              style={{ fontFamily: "'Oswald', sans-serif" }}
              onClick={openQuote}
            >
              Get a Cleaning Quote
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-10 sm:mb-14">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-10 sm:mb-14">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent flex items-center justify-center mx-auto mb-5 shadow-md">
                <span className="text-2xl sm:text-3xl font-extrabold text-black" style={{ fontFamily: "'Oswald', sans-serif" }}>1</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3">Book Online</h3>
              <p className="text-muted-foreground text-base sm:text-lg">Fill out our quick quote form with your details and the type of clean you need. It only takes 10 seconds.</p>
            </div>
            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent flex items-center justify-center mx-auto mb-5 shadow-md">
                <span className="text-2xl sm:text-3xl font-extrabold text-black" style={{ fontFamily: "'Oswald', sans-serif" }}>2</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3">We Confirm the Details</h3>
              <p className="text-muted-foreground text-base sm:text-lg">Our team gives you a call to confirm the details, answer any questions, and lock in your preferred date and time.</p>
            </div>
            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent flex items-center justify-center mx-auto mb-5 shadow-md">
                <span className="text-2xl sm:text-3xl font-extrabold text-black" style={{ fontFamily: "'Oswald', sans-serif" }}>3</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3">You Relax</h3>
              <p className="text-muted-foreground text-base sm:text-lg">Sit back and let our professional cleaners take care of everything. Come home to a spotless space.</p>
            </div>
          </div>
          <div className="text-center">
            <Button
              className="bg-accent hover:bg-accent/90 text-black font-bold text-lg uppercase tracking-wide px-10 py-4 rounded-lg shadow-lg"
              style={{ fontFamily: "'Oswald', sans-serif" }}
              onClick={openQuote}
            >
              Book Your Clean Now
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-4 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-8 sm:mb-12">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2">
              {service.isRecommended && (
                <Badge className="absolute top-2 sm:top-4 right-2 sm:right-4 z-10 bg-accent text-accent-foreground text-xs sm:text-lg px-2 sm:px-4 py-1 sm:py-2 font-bold shadow-lg animate-pulse">
                  RECOMMENDED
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
                <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-1">{service.title}</h3>
                <p className="text-base sm:text-lg font-bold text-accent mb-1">{service.price}</p>
                {service.title === "General Clean" && (
                  <div className="mb-3 p-2 bg-accent/10 rounded-lg border border-accent/30">
                    <p className="text-xs sm:text-sm font-bold text-accent">
                      Save 15% Weekly · 10% Fortnightly · 5% Monthly
                    </p>
                  </div>
                )}
                {service.title !== "General Clean" && <div className="mb-3" />}
                <p className="text-sm sm:text-base text-muted-foreground mb-4">{service.description}</p>

                {service.includes && (
                  <p className="text-sm font-semibold text-accent italic mb-3">{service.includes}</p>
                )}

                <div className={`${service.items.length > 6 ? 'grid grid-cols-2 gap-x-3' : ''} gap-y-1.5 mb-5`}>
                  {service.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-4 h-4 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5 text-white" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-black font-bold text-base py-3 rounded-full shadow-md"
                  onClick={openQuote}
                >
                  Book My Clean
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits of Hiring TidyStar */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Team photo with badges */}
            <div className="relative flex justify-center">
              <div className="relative">
                <div className="absolute -left-6 -top-6 -bottom-6 w-3/4 bg-accent rounded-3xl"></div>
                <img
                  src={teamPhoto}
                  alt="TidyStar Cleaning Team"
                  className="relative rounded-2xl shadow-xl w-full max-w-md object-cover z-10"
                  loading="lazy"
                  decoding="async"
                />
                {/* Over 40 Years badge */}
                <div className="absolute -top-4 -right-4 z-20 w-24 h-24 sm:w-28 sm:h-28">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-green-600 to-green-800 flex flex-col items-center justify-center text-white shadow-lg border-4 border-white">
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wide">Over</span>
                    <span className="text-xl sm:text-2xl font-extrabold leading-none">40</span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wide">Years</span>
                  </div>
                </div>
                {/* Google review card */}
                <div className="absolute -bottom-6 right-0 sm:-right-6 z-20 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
                  <img src={googleGLogo} alt="Google" className="w-8 h-8" />
                  <div>
                    <div className="flex text-accent mb-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs font-semibold text-foreground">4.9 stars, 152 reviews</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Benefits content */}
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">Benefits of Hiring <span className="text-accent">TidyStar</span> Cleaning</h2>
              <p className="text-lg text-muted-foreground">Transforming Spaces with Specialised Cleaning Solutions.</p>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-lg font-bold">Eco-Friendly Products</h3>
                  </div>
                  <p className="text-muted-foreground ml-9">We only use eco-friendly products that are safe for your family and pets. Our cleaning products are free from harsh chemicals and toxins that can harm the environment and your health.</p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-lg font-bold">Professional and Reliable Services</h3>
                  </div>
                  <p className="text-muted-foreground ml-9">At TidyStar, we take pride in our work and strive to deliver exceptional results every time. Our team of experienced cleaners is fully trained and equipped to handle all types of cleaning jobs.</p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-lg font-bold">100% Satisfaction Guarantee</h3>
                  </div>
                  <p className="text-muted-foreground ml-9">If your cleaner misses something on the cleaning service checklist, we'll send the cleaner back to redo it free of charge. We also offer a 100% bond back guarantee on end of lease cleaning.</p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-lg font-bold">Same Trusted Team Every Time</h3>
                  </div>
                  <p className="text-muted-foreground ml-9">Unlike other services that send different cleaners each visit, we assign the same trusted team to your home so they know your preferences and deliver consistent results.</p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-lg font-bold">Paid Above Industry Standard</h3>
                  </div>
                  <p className="text-muted-foreground ml-9">Our cleaners are paid above industry standard because well-paid cleaners take real pride in their work and treat your home like their own.</p>
                </div>
              </div>

              <div className="text-center lg:text-left">
                <Button
                  className="bg-accent hover:bg-accent/90 text-black font-bold text-base px-8 py-3 rounded-lg shadow-md"
                  onClick={openQuote}
                >
                  Get a Quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Cleaners */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-3">
            Meet Our Cleaners
          </h2>
          <p className="text-center text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
            The people behind every spotless home. Every cleaner passes our 5-step vetting process — police check, ID verification, reference checks, in-person interview, and a supervised trial clean. They're paid above industry standard because well-paid cleaners take real pride in their work.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Sarah",
                photo: teamP1,
                desc: "Sarah brings warmth and precision to every clean. Known for her attention to detail, she leaves every home feeling fresh and welcoming.",
              },
              {
                name: "Maria",
                photo: teamP2,
                desc: "Maria has a natural talent for organisation and deep cleaning. Her Sydney clients often say she notices things they never would.",
              },
              {
                name: "Linda",
                photo: teamP3,
                desc: "With years of experience, Linda is one of our most thorough cleaners. Clients regularly request her for her friendly nature and consistent results.",
              },
              {
                name: "Kate",
                photo: teamP4,
                desc: "Kate is dedicated to delivering exceptional results every time. Her positive attitude and hard work make her a client favourite.",
              },
            ].map((member) => (
              <div key={member.name} className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden border-4 border-accent/20">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4">Before & After Gallery</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              Before and after images from real TidyStar cleaning jobs across Sydney. These examples show the level of detail and finish our cleaners deliver across kitchens, bathrooms, and more.
            </p>
            <Button
              className="bg-accent hover:bg-accent/90 text-black font-bold text-base px-8 py-3 rounded-full shadow-md"
              onClick={openQuote}
            >
              Book Your Transformation
            </Button>
            <p className="text-sm font-semibold text-accent mt-3">100% Money-back guarantee</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { label: "Rangehood", before: ba2b, after: ba2a, quote: "They cleaned it back to stainless steel. Couldn't believe it!", reviewer: "Daniel P." },
              { label: "Floors", before: ba3b, after: ba3a, quote: "Got my full bond back!", reviewer: "Rachel N." },
              { label: "Stovetop", before: baOvenBefore, after: ba4, quote: "They made it look factory new. Amazing attention to detail.", reviewer: "Tom B." },
              { label: "Mould", before: ba5b, after: ba5a, quote: "They got it completely clean again. Looks brand new!", reviewer: "Chloe W." },
              { label: "Bathroom", before: ba22b, after: ba22a, quote: "The bathroom looks incredible. Can't believe the difference!", reviewer: "Sarah M." },
            ].map((item, i) => (
              <Card key={i} className="overflow-hidden">
                {item.before && item.after ? (
                  <div className="flex h-48 sm:h-56">
                    <div className="flex-1 relative">
                      <span className="absolute top-2 left-2 bg-black/70 text-white text-xs font-bold px-2 py-0.5 rounded z-10">Before</span>
                      <img src={item.before} alt={`${item.label} before`} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                    </div>
                    <div className="flex-1 relative">
                      <span className="absolute top-2 left-2 bg-accent text-black text-xs font-bold px-2 py-0.5 rounded z-10">After</span>
                      <img src={item.after} alt={`${item.label} after`} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                    </div>
                  </div>
                ) : (
                  <div className="h-48 sm:h-56">
                    <img src={item.single} alt={item.label} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                  </div>
                )}
                <CardContent className="p-4">
                  <h3 className="font-bold text-sm uppercase tracking-wide text-foreground mb-2">{item.label}</h3>
                  <p className="text-sm text-muted-foreground italic">"{item.quote}"</p>
                  <p className="text-xs font-semibold text-accent mt-1">— {item.reviewer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              className="bg-accent hover:bg-accent/90 text-black font-bold text-base px-8 py-3 rounded-full shadow-md"
              onClick={openQuote}
            >
              Get Your Free Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Home Cleaning Checklist Section */}
      <section className="bg-secondary/20 py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-4 text-accent">Your Home Cleaning Checklist</h2>
          <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-3xl mx-auto">
            See below a detailed checklist of what's included in each of our standard domestic cleaning services. Or view the <Link to="/faq" className="text-primary underline hover:text-primary/80">full checklist</Link>.
          </p>

          {/* Desktop: 4-column grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {checklistData.map((room, idx) => (
              <Card key={idx} className="overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img src={room.image} alt={room.title} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                </div>
                <CardContent className="p-5">
                  <h3 className="text-lg font-bold text-center mb-4">{room.title}</h3>
                  <ul className="space-y-2">
                    {room.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                        <div className="w-4 h-4 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 mt-0.5"><Check className="w-2.5 h-2.5 text-white" /></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Mobile: Accordion collapse/expand, first one open */}
          <div className="md:hidden">
            <Accordion type="single" collapsible defaultValue="checklist-0" className="space-y-4">
              {checklistData.map((room, idx) => (
                <AccordionItem key={idx} value={`checklist-${idx}`} className="bg-card rounded-lg border overflow-hidden">
                  <AccordionTrigger className="px-4 py-3 hover:no-underline">
                    <div className="flex items-center gap-3">
                      <img src={room.image} alt={room.title} className="w-12 h-12 rounded-lg object-cover" loading="lazy" decoding="async" />
                      <span className="font-bold text-base">{room.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    <ul className="space-y-2">
                      {room.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                          <div className="w-4 h-4 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 mt-0.5"><Check className="w-2.5 h-2.5 text-white" /></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Get My Quote Button */}
          <div className="text-center mt-10">
            <Button
              size="lg"
              className="text-lg sm:text-xl px-10 py-5 bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-all duration-300 shadow-lg font-bold rounded-full"
              onClick={openQuote}
            >
              Get My Quote
            </Button>
          </div>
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
              TidyStar Cleaning provides home cleaning services to most of Sydney. If your home is located within one of the areas below, we've got you covered.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {serviceAreas.map((area, index) => (
                <Card key={index} className="p-4 text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <span className="text-lg font-medium">{area}</span>
                  </CardContent>
                </Card>
              ))}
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
                <AccordionTrigger className="text-xl font-semibold text-accent hover:no-underline">
                  How can I get a quote for a cleaning service in {suburbName}?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Getting a quote is simple - just click "Quote Me" and complete our booking form. Our system automatically calculates your quote based on your home's size and specific cleaning needs. We determine your home's size using the number of bedrooms and bathrooms, and you can add optional extras to customize the service beyond a standard clean.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-accent hover:no-underline">
                  Will you provide equipment?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Yes, our {suburbName} cleaning professionals bring all necessary equipment and cleaning products at no extra cost. If you prefer us to use your own equipment or specific products (including eco-friendly or organic options), just let the cleaners know when they arrive - they'll be happy to accommodate your preferences.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-accent hover:no-underline">
                  How long will it take to clean my home?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Cleaning time varies based on your home's size and selected services. Our system calculates the time needed using your bedroom and bathroom count, plus any additional services you've chosen. While time estimates don't appear during online booking, they're used for administrative planning and we can provide them upon request.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-accent hover:no-underline">
                  Do I have to be home when the cleaners come?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  No, you don't need to be present. Many {suburbName} clients provide a key to our cleaners, allowing them to enjoy their free time elsewhere. All our cleaning professionals undergo thorough background checks for your peace of mind.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-accent hover:no-underline">
                  How can I book a cleaning service in {suburbName}?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Booking is straightforward: complete our online form with your cleaning requirements, enter your payment details, and click "book." We'll match you with experienced {suburbName} cleaning professionals and send an email confirmation of your booking.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-accent hover:no-underline">
                  When are the cleaners available to come?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  Our extensive network of {suburbName} cleaners means we have availability most days and times. If you can select a time slot online, it's almost certainly available. For the fastest match with available cleaners, please indicate if your preferred day or time is flexible when booking.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-accent hover:no-underline">
                  How many cleaners will come to my home?
                </AccordionTrigger>
                <AccordionContent className="text-lg text-muted-foreground leading-relaxed pt-4">
                  The team size depends on your location, requested time, and job duration. Most services include at least two cleaners. Smaller jobs (2-3 hours) may have one cleaner, while larger jobs (over 3 hours) typically have a minimum of two team members.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8" className="bg-card rounded-lg border px-6">
                <AccordionTrigger className="text-xl font-semibold text-accent hover:no-underline">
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

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-accent via-accent/95 to-accent py-14 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-4">Ready for a Spotless Home?</h2>
          <p className="text-lg text-black/80 mb-8 max-w-2xl mx-auto">Get your free quote in 10 seconds. Our team will call to confirm the details and lock in your clean.</p>
          <Button
            size="lg"
            className="bg-black hover:bg-black/90 text-white font-bold text-lg uppercase tracking-wide px-10 py-4 rounded-full shadow-lg"
            style={{ fontFamily: "'Oswald', sans-serif" }}
            onClick={openQuote}
          >
            Get Your Free Quote Now
          </Button>
        </div>
      </section>

      <Footer />

      {/* Fixed bottom CTA - mobile only */}
      <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden p-3 bg-white border-t border-gray-200 shadow-[0_-4px_12px_rgba(0,0,0,0.1)]">
        <a
          href="#quote-form"
          onClick={(e) => { e.preventDefault(); openQuote(); }}
          className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-black font-bold text-base py-3.5 rounded-full shadow-lg transition-colors"
        >
          <CalendarDays className="w-5 h-5" />
          Get a Free Cleaning Quote
        </a>
      </div>

      {/* Quote Form Popup */}
      {isQuoteOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setIsQuoteOpen(false)}>
          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsQuoteOpen(false)}
              className="absolute top-2 right-2 z-10 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <HeroQuoteForm />
          </div>
        </div>
      )}

      {/* Spacer for fixed bottom CTA on mobile */}
      <div className="h-16 sm:hidden" />
    </div>
  );
};

export default Index;