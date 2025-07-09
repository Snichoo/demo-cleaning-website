import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 py-3 sm:py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-lg sm:text-2xl font-bold text-primary">
            ⭐ TidyStar Cleaning
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6 items-center">
            <Link to="/faq" className="text-base text-foreground hover:text-primary transition-colors">
              FAQ & Checklists
            </Link>
            <a 
              href="tel:+61234567890" 
              className="flex items-center space-x-2 text-base text-foreground hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>(02) 3456 7890</span>
            </a>
            <Button variant="default" className="text-base" asChild>
              <Link to="/booking">Get Your Quote</Link>
            </Button>
          </nav>

          {/* Medium screens - simplified nav */}
          <div className="hidden md:flex lg:hidden items-center space-x-4">
            <a 
              href="tel:+61234567890" 
              className="flex items-center space-x-1 text-sm text-foreground hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">(02) 3456 7890</span>
            </a>
            <Button variant="default" size="sm" className="text-sm" asChild>
              <Link to="/booking">Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/faq" 
                className="text-base text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                FAQ & Checklists
              </Link>
              <a 
                href="tel:+61234567890" 
                className="flex items-center space-x-2 text-base text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Phone className="h-4 w-4" />
                <span>(02) 3456 7890</span>
              </a>
              <Button variant="default" className="text-base w-full" asChild>
                <Link to="/booking" onClick={() => setIsMobileMenuOpen(false)}>
                  Get Your Quote
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;