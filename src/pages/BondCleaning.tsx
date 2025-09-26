import { useParams, Navigate } from "react-router-dom";
import { sydneySuburbs, getSuburbFromSlug } from "@/data/sydneySuburbs";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Star, Check, Shield, Clock, Award } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Import images
import endOfLeaseImage from "@/assets/end-of-lease-clean-room.jpg";
import verifiedBadgeClean from "@/assets/verified-badge-clean.png";
import profileVanessa from "@/assets/profile-vanessa.jpg";
import profileSonia from "@/assets/profile-sonia.jpg";
import profileJian from "@/assets/profile-jian.jpg";
const googleGLogo = "/lovable-uploads/62f09e6e-dfbb-477d-9d96-884f48b77d99.png";
const satisfactionBadgeImage = "/lovable-uploads/721857a0-8cbc-420b-8eb8-a177304fd16c.png";

const BondCleaning = () => {
  const { suburb: suburbSlug } = useParams();
  
  // Get suburb name from slug
  const suburbName = suburbSlug ? getSuburbFromSlug(suburbSlug) : "";
  
  // Check if suburb exists
  if (!suburbSlug || !sydneySuburbs.includes(suburbName)) {
    return <Navigate to="/" replace />;
  }

  // SEO metadata
  const pageTitle = `Bond Cleaning - ${suburbName}, NSW | TidyStar Cleaning`;
  const pageDescription = `Professional bond cleaning in ${suburbName} with 100% bond back guarantee. End of lease cleaning experts serving ${suburbName}. Book online for instant quote.`;
  const canonicalUrl = `https://tidystarcleaning.com.au/bond-cleaning-${suburbSlug}/`;
  const keywords = `bond cleaning ${suburbName}, end of lease cleaning ${suburbName}, vacate cleaning ${suburbName}, move out cleaning ${suburbName}, rental cleaning ${suburbName}, bond back guarantee ${suburbName}`;

  const reviews = [
    { 
      name: "Vanessa Lindner", 
      text: `Got my full bond back! Amazing bond cleaning service in ${suburbName}.`, 
      rating: 5,
      date: "14/10/2024",
      avatar: "V",
      verified: true,
      profileImage: profileVanessa,
      avatarBg: "#5C6BC0"
    },
    { 
      name: "Sonia Sofat", 
      text: "Very easy and smooth booking process. The end of lease clean was fantastic and done to a high standard. Property manager was very happy!", 
      rating: 5,
      date: "04/10/2024",
      avatar: "S",
      verified: true,
      profileImage: profileSonia,
      avatarBg: "#EC407A"
    },
    { 
      name: "Jian Tai", 
      text: "Thorough bond cleaning, passed inspection first time. Highly recommend!", 
      rating: 5,
      date: "04/10/2024",
      avatar: "J",
      verified: true,
      profileImage: profileJian,
      avatarBg: "#F4511E"
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "100% Bond Back Guarantee",
      description: `We guarantee you'll get your bond back or we'll return to fix any issues free of charge in ${suburbName}.`
    },
    {
      icon: Check,
      title: "REA Approved Checklist",
      description: "We follow the Real Estate Agent's comprehensive cleaning checklist to ensure nothing is missed."
    },
    {
      icon: Clock,
      title: "Same Day Service",
      description: `Emergency bond cleaning available in ${suburbName}. Book before 10am for same day service.`
    },
    {
      icon: Award,
      title: "Certified Professionals",
      description: "All our bond cleaning specialists are trained, insured, and background checked."
    }
  ];

  const bondCleaningChecklist = {
    kitchen: [
      "Clean inside and outside of all cupboards and drawers",
      "Degrease and clean oven, stovetop, and rangehood",
      "Clean and disinfect sink and taps",
      "Clean dishwasher inside and out",
      "Clean splashback and walls",
      "Clean light fixtures and switches"
    ],
    bathroom: [
      "Clean and disinfect toilet, including behind and around",
      "Remove soap scum from shower screens",
      "Clean and disinfect all tiles and grout",
      "Clean exhaust fans and vents",
      "Clean mirrors and cabinet",
      "Clean and disinfect sink, taps, and drains"
    ],
    bedrooms: [
      "Clean inside all built-in wardrobes",
      "Clean all walls and remove marks",
      "Clean windows inside and out (where accessible)",
      "Clean window tracks and sills",
      "Clean light fixtures and ceiling fans",
      "Clean skirting boards and door frames"
    ],
    living: [
      "Vacuum and mop all floors",
      "Clean all walls and remove scuff marks",
      "Clean windows, tracks, and sills",
      "Clean air conditioning filters",
      "Clean all power points and light switches",
      "Remove cobwebs from all areas"
    ]
  };

  const pricingPlans = [
    {
      title: "Studio/1 Bed",
      price: "$399",
      features: [
        "Up to 1 bedroom",
        "1 bathroom",
        "Full bond clean checklist",
        "Bond back guarantee",
        "Free re-clean if needed"
      ]
    },
    {
      title: "2 Bedroom",
      price: "$499",
      features: [
        "2 bedrooms",
        "Up to 2 bathrooms",
        "Full bond clean checklist",
        "Bond back guarantee",
        "Free re-clean if needed",
        "Most popular size"
      ],
      popular: true
    },
    {
      title: "3+ Bedroom",
      price: "From $599",
      features: [
        "3+ bedrooms",
        "2+ bathrooms",
        "Full bond clean checklist",
        "Bond back guarantee",
        "Free re-clean if needed",
        "Custom quote available"
      ]
    }
  ];

  const faqs = [
    {
      question: `What is included in bond cleaning in ${suburbName}?`,
      answer: `Our bond cleaning service in ${suburbName} includes a comprehensive clean of all rooms, kitchen appliances (oven, stovetop, rangehood), bathrooms, windows (inside), walls, light fixtures, and more. We follow a detailed checklist approved by real estate agents.`
    },
    {
      question: "Do you guarantee I'll get my bond back?",
      answer: "Yes! We offer a 100% bond back guarantee. If your property manager finds any issues with our cleaning, we'll return free of charge to fix them within 72 hours of your inspection."
    },
    {
      question: "How long does bond cleaning take?",
      answer: "Bond cleaning typically takes 4-8 hours depending on property size. A 2-bedroom unit usually takes 4-5 hours, while a 4-bedroom house may take 7-8 hours with our professional team."
    },
    {
      question: "Do I need to be present during the cleaning?",
      answer: "No, you don't need to be present. Many clients provide keys or access codes. We'll send before and after photos, and you can inspect the property when convenient."
    },
    {
      question: "What's not included in bond cleaning?",
      answer: "Standard bond cleaning doesn't include carpet steam cleaning, pest control, or external window cleaning above ground floor. These services are available as add-ons if required by your lease agreement."
    },
    {
      question: `How do I book bond cleaning in ${suburbName}?`,
      answer: `Simply click 'Book Now', enter your property details and moving date. We'll provide an instant quote for bond cleaning in ${suburbName}. You can book online 24/7 and we'll confirm within minutes.`
    }
  ];

  return (
    <>
      <SEOHead 
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        keywords={keywords}
      />
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
        <Header />

        {/* Hero Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-cyan-500/5 to-blue-500/10" />
          <div className="container mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <Badge className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white">
                  100% Bond Back Guarantee
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Bond Cleaning Services in{" "}
                  <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    {suburbName}
                  </span>
                </h1>
                <p className="text-xl text-gray-600">
                  Professional end of lease cleaning in {suburbName} with 100% bond back guarantee. 
                  REA approved checklist. Same day service available.
                </p>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Link to="/booking">
                      <Button size="lg" className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transform transition hover:-translate-y-1">
                        Get Instant Quote
                      </Button>
                    </Link>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="px-8 py-6 text-lg rounded-full"
                      onClick={() => window.location.href = 'tel:0291889549'}
                    >
                      Call 02 9188 9549
                    </Button>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-semibold">Bond Back Guarantee</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-semibold">Same Day Service</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 blur-3xl" />
                <img 
                  src={endOfLeaseImage} 
                  alt={`Professional bond cleaning service in ${suburbName}`}
                  className="rounded-3xl shadow-2xl relative z-10 w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl z-20">
                  <div className="flex items-center gap-3">
                    <img src={satisfactionBadgeImage} alt="Bond back guaranteed" className="w-16 h-16" />
                    <div>
                      <p className="font-semibold">100% Bond Back</p>
                      <p className="text-sm text-gray-600">Guaranteed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Why Choose TidyStar for Bond Cleaning in {suburbName}</h2>
              <p className="text-xl text-gray-600">We make getting your bond back stress-free</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <feature.icon className="w-12 h-12 mx-auto mb-4 text-teal-600" />
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 px-4 bg-gradient-to-br from-teal-50 to-cyan-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Bond Cleaning Prices in {suburbName}</h2>
              <p className="text-xl text-gray-600">Transparent pricing with no hidden fees</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <Card key={index} className={`relative ${plan.popular ? 'ring-2 ring-teal-500 shadow-xl' : ''}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white">
                      Most Popular
                    </Badge>
                  )}
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
                    <div className="text-4xl font-bold text-teal-600 mb-6">{plan.price}</div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-green-500 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/booking" className="block">
                      <Button className={`w-full ${plan.popular ? 'bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white' : ''}`}>
                        Book Now
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Cleaning Checklist */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Our Bond Cleaning Checklist</h2>
              <p className="text-xl text-gray-600">REA approved comprehensive cleaning checklist</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {Object.entries(bondCleaningChecklist).map(([area, items]) => (
                <Card key={area} className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 capitalize text-teal-600">{area}</h3>
                    <ul className="space-y-2">
                      {items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <p className="text-lg text-gray-600 mb-6">
                Plus many more items to ensure your property passes inspection
              </p>
              <Link to="/booking">
                <Button size="lg" className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white">
                  Get Full Checklist & Quote
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-20 px-4 bg-gradient-to-br from-teal-50 to-cyan-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Bond Cleaning Reviews from {suburbName}</h2>
              <div className="flex items-center justify-center gap-4">
                <img src={googleGLogo} alt="Google" className="h-8" />
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-lg font-semibold">4.9</span>
                  <span className="text-gray-600">2,341 reviews</span>
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {reviews.map((review, index) => (
                <Card key={index} className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      {review.profileImage ? (
                        <img 
                          src={review.profileImage} 
                          alt={review.name} 
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div 
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold"
                          style={{ backgroundColor: review.avatarBg }}
                        >
                          {review.avatar}
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{review.name}</h3>
                          {review.verified && (
                            <img src={verifiedBadgeClean} alt="Verified" className="w-4 h-4" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex mb-3">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-700">{review.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-4xl font-bold text-center mb-12">
              Bond Cleaning FAQs for {suburbName}
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-gray-50 rounded-lg">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <span className="text-left font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4 text-gray-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <Card className="bg-gradient-to-br from-teal-600 to-cyan-600 text-white overflow-hidden relative">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
              <CardContent className="p-12 text-center relative z-10">
                <h2 className="text-4xl font-bold mb-4">
                  Get Your Bond Back in {suburbName}
                </h2>
                <p className="text-xl mb-8 opacity-90">
                  Professional bond cleaning with 100% guarantee. Book today!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/booking">
                    <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-6 text-lg">
                      Book Bond Cleaning Now
                    </Button>
                  </Link>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white/20 px-8 py-6 text-lg"
                    onClick={() => window.location.href = 'tel:0291889549'}
                  >
                    Call 02 9188 9549
                  </Button>
                </div>
                <p className="mt-8 text-sm opacity-90">
                  * 100% Bond Back Guarantee - Terms and conditions apply
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default BondCleaning;
