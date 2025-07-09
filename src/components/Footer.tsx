import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              TidyStar Cleaning
            </h3>
            <p className="text-primary-foreground/90 leading-relaxed">
              Sydney's most trusted cleaning service with 100% satisfaction guarantee. Professional, reliable, and affordable.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="hover:text-accent transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors duration-300">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary-foreground">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-300 hover:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/booking" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-300 hover:underline"
                >
                  Book Now
                </Link>
              </li>
              <li>
                <Link 
                  to="/faq" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-300 hover:underline"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-300 hover:underline"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary-foreground">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent" />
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
                <Phone className="h-5 w-5 text-accent" />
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
                <MapPin className="h-5 w-5 text-accent" />
                <div>
                  <span className="text-primary-foreground/80">Sydney, NSW</span>
                  <p className="text-sm text-primary-foreground/60">Serving all areas</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary-foreground">Our Services</h4>
            <ul className="space-y-3">
              <li className="text-primary-foreground/80">Regular Cleaning</li>
              <li className="text-primary-foreground/80">Deep Cleaning</li>
              <li className="text-primary-foreground/80">End of Lease Cleaning</li>
              <li className="text-primary-foreground/80">Office Cleaning</li>
              <li className="text-primary-foreground/80">Carpet Cleaning</li>
              <li className="text-primary-foreground/80">Window Cleaning</li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/80 text-center md:text-left">
              © 2025 TidyStar Cleaning. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors duration-300">
                Insurance
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;