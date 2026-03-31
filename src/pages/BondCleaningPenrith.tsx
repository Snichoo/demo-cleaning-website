import { SEOHead } from "@/components/SEOHead";
import Index from "./Index";

const BondCleaningPenrith = () => {
  const suburbName = "Penrith and Surrounding Area";

  const pageTitle = `Bond Cleaning - ${suburbName}, NSW | TidyStar Cleaning`;
  const pageDescription = `Professional bond cleaning in ${suburbName} with 100% bond back guarantee. End of lease cleaning experts serving ${suburbName}. Book online for instant quote.`;
  const canonicalUrl = `https://tidystarcleaning.com.au/bond-cleaning/penrith-and-surrounding-area/`;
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

export default BondCleaningPenrith;


