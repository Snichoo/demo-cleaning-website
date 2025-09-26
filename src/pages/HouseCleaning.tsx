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

const HouseCleaning = () => {
  const { suburb: suburbSlug } = useParams();
  const [activeTab, setActiveTab] = useState("standard");
  
  // Get suburb name from slug
  const suburbName = suburbSlug ? getSuburbFromSlug(suburbSlug) : "";
  
  // Check if suburb exists
  if (!suburbSlug || !sydneySuburbs.includes(suburbName)) {
    return <Navigate to="/" replace />;
  }

  // SEO metadata
  const pageTitle = `House Cleaning - ${suburbName}, NSW | TidyStar Cleaning`;
  const pageDescription = `House cleaning in ${suburbName} made easy with TidyStar Cleaning. Regular cleaning, end of lease cleaning & deep cleaning are available. Book Now.`;
  const canonicalUrl = `https://tidystarcleaning.com.au/house-cleaning-${suburbSlug}/`;
  const keywords = `house cleaning ${suburbName}, home cleaning ${suburbName}, domestic cleaning ${suburbName}, cleaning services ${suburbName}, professional cleaners ${suburbName}, TidyStar ${suburbName}`;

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
      description: `For a flat or hourly rate, enjoy a spotless home with our general house cleaning services in ${suburbName}.`,
      price: "Starts from $129",
      image: generalCleaningImage,
      isRecommended: false,
    },
    {
      title: "Deep Cleaning",
      description: `Our deep cleaning services in ${suburbName} reach every corner of your home, removing dirt and grime from areas that are often overlooked.`,
      price: "Starting from $194",
      image: deepCleaningImage,
      isRecommended: false,
    },
    {
      title: "End of Lease Cleaning",
      description: `Moving out? Our end of lease cleaning services in ${suburbName} ensure your property is in perfect condition, helping you secure your bond refund.`,
      price: "From $399",
      image: endOfLeaseImage,
      isRecommended: true,
    },
  ];

  const tabContent = {
    standard: {
      title: "Standard Cleaning",
      includes: [
        "✓ All Rooms",
        "✓ Bathrooms",
        "✓ Kitchen",
        "✓ Basic Dusting"
      ],
      excludes: [
        "✗ Deep Stain Removal",
        "✗ Oven & BBQ Deep Clean",
        "✗ Window Exterior",
        "✗ Carpet Steam"
      ]
    },
    deep: {
      title: "Deep Cleaning",
      includes: [
        "✓ Everything in Standard",
        "✓ Inside Appliances",
        "✓ Light Fixtures",
        "✓ Baseboards & Walls",
        "✓ Window Interiors",
        "✓ Door Frames"
      ],
      excludes: [
        "✗ Carpet Steam",
        "✗ Exterior Windows",
        "✗ Garage Cleaning"
      ]
    },
    endOfLease: {
      title: "End of Lease",
      includes: [
        "✓ Everything in Deep",
        "✓ Oven & BBQ Clean",
        "✓ All Drawers & Cabinets",
        "✓ Window Tracks",
        "✓ Light Switches",
        "✓ Bond Back Guarantee"
      ],
      excludes: [
        "✗ Carpet Steam (Available as add-on)",
        "✗ Pest Control"
      ]
    }
  };

  const faqs = [
    {
      question: `What areas do you service in ${suburbName}?`,
      answer: `We provide comprehensive cleaning services throughout ${suburbName} and surrounding areas. Our professional team is familiar with all property types in ${suburbName}, from apartments to large family homes.`
    },
    {
      question: "How do I book a cleaning service?",
      answer: "Booking is easy! Simply click the 'Book Now' button, select your service type, property size, and preferred date. You can book online 24/7 and we'll confirm your appointment within minutes."
    },
    {
      question: "What's included in a standard house cleaning?",
      answer: "Our standard cleaning includes all rooms, bathrooms, kitchen, dusting, vacuuming, mopping, and surface cleaning. For a detailed list, please check our services section above."
    },
    {
      question: "Do you provide the cleaning supplies?",
      answer: "Yes! Our professional cleaners bring all necessary cleaning supplies and equipment. If you have specific products you'd prefer us to use, just let us know."
    },
    {
      question: "Are you insured and bonded?",
      answer: "Yes, TidyStar Cleaning is fully insured with public liability insurance. All our cleaners are background-checked and trained to deliver the highest quality service."
    },
    {
      question: `How much does house cleaning cost in ${suburbName}?`,
      answer: `Our house cleaning services in ${suburbName} start from $129 for standard cleaning. The final price depends on your property size and cleaning requirements. Get an instant quote through our booking system.`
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
                  Trusted by 10,000+ {suburbName} Residents
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Professional House Cleaning Services in{" "}
                  <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    {suburbName}
                  </span>
                </h1>
                <p className="text-xl text-gray-600">
                  Transform your home with {suburbName}'s most trusted cleaning service. 
                  From regular maintenance to deep cleans, we've got you covered.
                </p>
                <div className="flex gap-4 items-center">
                  <Link to="/booking">
                    <Button size="lg" className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transform transition hover:-translate-y-1">
                      Get Instant Quote
                    </Button>
                  </Link>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">4.9/5 (2,341 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 blur-3xl" />
                <img 
                  src={heroImage} 
                  alt={`Professional house cleaning service in ${suburbName}`}
                  className="rounded-3xl shadow-2xl relative z-10 w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl z-20">
                  <div className="flex items-center gap-3">
                    <img src={satisfactionBadgeImage} alt="Satisfaction guaranteed" className="w-16 h-16" />
                    <div>
                      <p className="font-semibold">100% Satisfaction</p>
                      <p className="text-sm text-gray-600">Guaranteed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Our House Cleaning Services in {suburbName}</h2>
              <p className="text-xl text-gray-600">Choose the perfect cleaning solution for your home</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="relative overflow-hidden hover:shadow-2xl transition-shadow">
                  {service.isRecommended && (
                    <Badge className="absolute top-4 right-4 z-10 bg-gradient-to-r from-teal-500 to-cyan-500 text-white">
                      Most Popular
                    </Badge>
                  )}
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-teal-600">{service.price}</span>
                      <Link to="/booking">
                        <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white">
                          Book Now
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Service Comparison */}
        <section className="py-20 px-4 bg-gradient-to-br from-teal-50 to-cyan-50">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Compare Our Cleaning Services</h2>
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-2 mb-8 bg-white p-2 rounded-full shadow-lg">
                {Object.keys(tabContent).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
                      activeTab === tab
                        ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tabContent[tab as keyof typeof tabContent].title}
                  </button>
                ))}
              </div>
              <Card className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-lg mb-4 text-green-600">Included:</h3>
                    <ul className="space-y-2">
                      {tabContent[activeTab as keyof typeof tabContent].includes.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-500" />
                          <span>{item.replace('✓ ', '')}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-4 text-red-600">Not Included:</h3>
                    <ul className="space-y-2">
                      {tabContent[activeTab as keyof typeof tabContent].excludes.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <X className="w-5 h-5 text-red-500" />
                          <span>{item.replace('✗ ', '')}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-8 text-center">
                  <Link to="/booking">
                    <Button size="lg" className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white">
                      Book {tabContent[activeTab as keyof typeof tabContent].title} Now
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">What {suburbName} Residents Say</h2>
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
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
        <section className="py-20 px-4 bg-gradient-to-br from-teal-50 to-cyan-50">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-4xl font-bold text-center mb-12">
              Frequently Asked Questions About House Cleaning in {suburbName}
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg shadow-md">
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
                  Ready for a Cleaner Home in {suburbName}?
                </h2>
                <p className="text-xl mb-8 opacity-90">
                  Join thousands of happy customers. Book your cleaning service today!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/booking">
                    <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-6 text-lg">
                      Book Online Now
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
              </CardContent>
            </Card>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HouseCleaning;
