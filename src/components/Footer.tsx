import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <img 
                src="/lovable-uploads/1ed2297d-7264-473a-8ff6-5e76a56948df.png" 
                alt="TidyStar Cleaning" 
                className="h-16 md:h-20 lg:h-20 w-auto"
              />
            </div>
            <p className="text-primary-foreground/90 leading-relaxed">
              Sydney's most trusted cleaning service with 100% satisfaction guarantee. Professional, reliable, and affordable.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary-foreground">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-foreground/80" />
                <div>
                  <a 
                    href="mailto:hello@tidystar.com.au" 
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-300"
                  >
                    hello@tidystar.com.au
                  </a>
                  <p className="text-sm text-primary-foreground/60">24/7 support</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-foreground/80" />
                <div>
                  <a 
                    href="tel:(02)3456789" 
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-300 font-medium"
                  >
                    (02) 3456 7890
                  </a>
                  <p className="text-sm text-primary-foreground/60">7 days a week</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary-foreground/80" />
                <div>
                  <span className="text-primary-foreground/80">477 Pitt St, Haymarket, NSW</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <p className="text-primary-foreground/80 text-center">
              © 2025 TidyStar Cleaning. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;