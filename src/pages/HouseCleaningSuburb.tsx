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
  const pageTitle = `House Cleaning - ${suburbName}, NSW | TidyStar Cleaning`;
  const pageDescription = `House cleaning in ${suburbName} made easy with TidyStar Cleaning. Regular cleaning, end of lease cleaning & deep cleaning are available. Book Now.`;
  const canonicalUrl = `https://tidystarcleaning.com.au/house-cleaning/${suburbSlug}/`;
  const keywords = `house cleaning ${suburbName}, home cleaning ${suburbName}, domestic cleaning ${suburbName}, cleaning services ${suburbName}, professional cleaners ${suburbName}, TidyStar ${suburbName}`;

  return (
    <>
      <SEOHead 
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        keywords={keywords}
      />
      <Index suburbName={suburbName} bookingLink="#quote-form" bookingText="Get Instant Quote" />
    </>
  );
};

export default HouseCleaningSuburb;
