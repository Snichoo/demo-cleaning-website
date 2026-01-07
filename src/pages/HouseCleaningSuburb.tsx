import { useParams, Navigate } from "react-router-dom";
import { sydneySuburbs, getSuburbFromSlug } from "@/data/sydneySuburbs";
import { SEOHead } from "@/components/SEOHead";

// Import the Index component and pass the suburb as a prop
import Index from "./Index";

const HouseCleaningSuburb = () => {
  const { suburb: suburbSlug } = useParams();
  
  // Get suburb name from slug
  const suburbName = suburbSlug ? getSuburbFromSlug(suburbSlug) : "";
  
  // Check if suburb exists
  if (!suburbSlug || !sydneySuburbs.includes(suburbName)) {
    return <Navigate to="/" replace />;
  }

  // SEO metadata
  const pageTitle = `House Cleaning - ${suburbName}, NSW | Clean2Go`;
  const pageDescription = `Cleaning services in ${suburbName} made easy with Clean2Go. End of lease cleaning, commercial cleaning, and high pressure cleaning available. Contact us for a quote.`;
  const canonicalUrl = `https://tidystarcleaning.com.au/house-cleaning/${suburbSlug}/`;
  const keywords = `house cleaning ${suburbName}, home cleaning ${suburbName}, domestic cleaning ${suburbName}, cleaning services ${suburbName}, professional cleaners ${suburbName}, Clean2Go ${suburbName}`;

  return (
    <>
      <SEOHead 
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        keywords={keywords}
      />
      <Index suburbName={suburbName} />
    </>
  );
};

export default HouseCleaningSuburb;
