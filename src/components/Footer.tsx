import { Mail, Phone, MapPin } from "lucide-react";
import SuburbLinks from "./SuburbLinks";

const Footer = () => {
  return (
    <footer className="bg-slate-50 text-foreground border-t border-border">
      <SuburbLinks />
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <img 
                src="/lovable-uploads/1ed2297d-7264-473a-8ff6-5e76a56948df.png" 
                alt="TidyStar Cleaning" 
                className="h-16 md:h-20 lg:h-20 w-auto"
              />
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Tidy Star Cleaning - Sydney's most trusted cleaning service with 100% satisfaction guarantee. Professional, reliable, and affordable home cleaning solutions across Sydney.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <a 
                    href="mailto:contact@tidystarcleaning.com.au" 
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    contact@tidystarcleaning.com.au
                  </a>
                  <p className="text-sm text-muted-foreground">24/7 support</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <div>
                  <a 
                    href="tel:0423637500" 
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
                  >
                    0423 637 500
                  </a>
                  <p className="text-sm text-muted-foreground">7 days a week</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <span className="text-muted-foreground">477 Pitt St, Haymarket, NSW</span>
                </div>
              </li>
            </ul>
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