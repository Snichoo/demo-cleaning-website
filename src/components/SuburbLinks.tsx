import { Link } from "react-router-dom";
import { getSlugFromSuburb } from "@/data/sydneySuburbs";

const popularSuburbs = [
  "Parramatta",
  "Chatswood",
  "Bondi",
  "Manly",
  "North Sydney",
  "Liverpool",
  "Blacktown",
  "Strathfield",
  "Bankstown",
  "Sutherland",
  "Castle Hill",
  "Penrith"
];

const SuburbLinks = () => {
  return (
    <div className="bg-gray-50 py-8 border-t">
      <div className="container mx-auto px-4">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Popular Service Areas
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popularSuburbs.map((suburb) => {
            const slug = getSlugFromSuburb(suburb);
            return (
              <div key={suburb} className="space-y-2">
                <Link
                  to={`/house-cleaning-${slug}`}
                  className="text-sm text-gray-600 hover:text-teal-600 transition-colors block"
                >
                  House Cleaning {suburb}
                </Link>
                <Link
                  to={`/bond-cleaning-${slug}`}
                  className="text-sm text-gray-600 hover:text-teal-600 transition-colors block"
                >
                  Bond Cleaning {suburb}
                </Link>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-gray-500 mt-6 text-center">
          We service all Sydney suburbs including the CBD, Eastern Suburbs, North Shore, 
          Inner West, Western Sydney, and Southern Sydney.
        </p>
      </div>
    </div>
  );
};

export default SuburbLinks;
