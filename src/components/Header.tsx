import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50 will-change-auto" style={{ margin: 0, padding: 0, transform: 'translateY(0px)' }}>
      <div className="container mx-auto px-4 py-3 sm:py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img 
              src="/lovable-uploads/Untitled%20design%20-%202025-10-01T000355.896.png" 
              alt="TidyStar Cleaning" 
              className="h-12 sm:h-16 md:h-20 lg:h-20 w-auto"
            />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6 items-center">
            <Link to="/faq" className="text-base font-medium text-foreground hover:text-primary transition-colors">
              FAQ & Checklists
            </Link>
            <Link to="/contact" className="text-base font-medium text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
            <a 
              href="tel:0410043321" 
              className="flex items-center space-x-2 text-base font-semibold text-foreground hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>0410 043 321</span>
            </a>
            <Button variant="default" className="text-base" asChild>
              <Link to="/booking">Book My Clean</Link>
            </Button>
          </nav>

          {/* Medium screens - simplified nav - Only show on large tablets/small desktops */}
          <div className="hidden md:flex lg:hidden items-center space-x-4">
            <a 
              href="tel:0410043321" 
              className="flex items-center space-x-1 text-sm text-foreground hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>0410 043 321</span>
            </a>
            <Button variant="default" size="sm" className="text-sm" asChild>
              <Link to="/booking">Book My Clean</Link>
            </Button>
          </div>

          {/* Mobile Navigation - Show on mobile and tablet */}
          <div className="flex md:hidden items-center space-x-2">
            <a 
              href="tel:0410043321" 
              className="flex items-center space-x-1 text-primary hover:text-primary/80 transition-colors text-xs"
            >
              <Phone className="h-4 w-4" />
              <span>0410 043 321</span>
            </a>
            <Button variant="default" size="sm" className="text-xs px-3 py-2" asChild>
              <Link to="/booking">Book My Clean</Link>
            </Button>
          </div>

          {/* Mobile Menu Button - Show on mobile and tablet */}
          <button
            className="lg:hidden ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-border pt-4 space-y-3">
            <Link 
              to="/faq" 
              className="block text-base text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              FAQ & Checklists
            </Link>
            <Link 
              to="/contact" 
              className="block text-base text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;