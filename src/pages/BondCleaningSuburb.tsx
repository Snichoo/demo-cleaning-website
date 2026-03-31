import { useParams, Navigate } from "react-router-dom";
import { sydneySuburbs, getSuburbFromSlug } from "@/data/sydneySuburbs";
import { SEOHead } from "@/components/SEOHead";

// Import the Index component and pass the suburb as a prop
import Index from "./Index";

const BondCleaningSuburb = () => {
  const { suburb: suburbSlug } = useParams();
  
  // Get suburb name from slug
  const suburbName = suburbSlug ? getSuburbFromSlug(suburbSlug) : "";
  
  // Check if suburb exists
  if (!suburbSlug || !sydneySuburbs.includes(suburbName)) {
    return <Navigate to="/" replace />;
  }

  // SEO metadata for bond cleaning
  const pageTitle = `Bond Cleaning - ${suburbName}, NSW | TidyStar Cleaning`;
  const pageDescription = `Professional bond cleaning in ${suburbName} with 100% bond back guarantee. End of lease cleaning experts serving ${suburbName}. Book online for instant quote.`;
  const canonicalUrl = `https://tidystarcleaning.com.au/bond-cleaning/${suburbSlug}/`;
  const keywords = `bond cleaning ${suburbName}, end of lease cleaning ${suburbName}, vacate cleaning ${suburbName}, move out cleaning ${suburbName}, rental cleaning ${suburbName}, bond back guarantee ${suburbName}`;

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

export default BondCleaningSuburb;
