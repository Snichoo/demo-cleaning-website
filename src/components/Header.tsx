import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="container mx-auto px-4 py-4 sm:py-6">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-lg sm:text-2xl font-bold text-primary">
          ⭐ TidyStar Cleaning
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 items-center">
          <Link to="/faq" className="text-lg text-foreground hover:text-primary transition-colors">
            FAQ & Checklists
          </Link>
          <Button variant="default" className="text-lg" asChild>
            <Link to="/booking">Book Now</Link>
          </Button>
        </nav>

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
              className="text-lg text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              FAQ & Checklists
            </Link>
            <Button variant="default" className="text-lg w-full" asChild>
              <Link to="/booking" onClick={() => setIsMobileMenuOpen(false)}>
                Book Now
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;