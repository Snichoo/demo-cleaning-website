import { Phone } from "lucide-react";
import { Link } from "react-router-dom";

const serviceAreas = [
  "Sydney CBD & Inner City",
  "Eastern Suburbs",
  "Inner West",
  "Lower North Shore",
  "Upper North Shore",
  "Northern Beaches",
  "Parramatta & Western Sydney",
  "Hills District",
  "South Sydney & St George",
  "Sutherland Shire",
  "South Western Sydney",
];

const Footer = () => {
  return (
    <footer className="bg-slate-50 text-foreground border-t border-border">
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <img
                src="/lovable-uploads/Untitled%20design%20-%202025-10-01T000355.896.png"
                alt="TidyStar Cleaning"
                className="h-16 md:h-20 lg:h-20 w-auto"
              />
            </div>
            <h3 className="text-lg font-semibold text-foreground">TidyStar Cleaning</h3>
            <p className="text-muted-foreground leading-relaxed">
              Tidy Star Cleaning - Sydney's most trusted cleaning service with 100% satisfaction guarantee. Professional, reliable, and affordable home cleaning solutions across Sydney.
            </p>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">Service Areas</h4>
            <ul className="space-y-2">
              {serviceAreas.map((area) => (
                <li key={area} className="text-muted-foreground">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">Contact Info</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <div>
                  <a
                    href="tel:0414134081"
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
                  >
                    0414 134 081
                  </a>
                  <p className="text-sm text-muted-foreground">7 days a week</p>
                </div>
              </li>
            </ul>
            <Link
              to="/faq"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
            >
              FAQ & Checklists
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-6">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <p className="text-muted-foreground text-center">
              © 2025 Tidy Star Cleaning (TidyStar Cleaning). All rights reserved. Sydney's premier house cleaning service.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
