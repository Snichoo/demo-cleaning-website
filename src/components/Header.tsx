import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import HeroQuoteForm from "@/components/HeroQuoteForm";

interface HeaderProps {
  bookingLink?: string;
  bookingText?: string;
}

const Header = ({ bookingText = "Book My Clean" }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  return (
    <>
    {/* Top bar with phone number */}
    <div className="fixed top-0 left-0 right-0 z-[51] bg-foreground text-background">
      <div className="container mx-auto px-4 py-1.5 flex items-center justify-center gap-2">
        <Phone className="h-3.5 w-3.5 text-accent" />
        <a href="tel:0410043321" className="text-sm font-bold tracking-wide hover:text-accent transition-colors">
          Call Us: <span className="text-accent">0410 043 321</span>
        </a>
      </div>
    </div>
    <header className="fixed top-[32px] left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50 will-change-auto" style={{ margin: 0, padding: 0 }}>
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
            <Button className="text-base bg-accent hover:bg-accent/90 text-black font-bold" onClick={() => setIsQuoteOpen(true)}>
              {bookingText}
            </Button>
          </nav>

          {/* Medium screens - simplified nav */}
          <div className="hidden md:flex lg:hidden items-center space-x-4">
            <Button size="sm" className="text-sm bg-accent hover:bg-accent/90 text-black font-bold" onClick={() => setIsQuoteOpen(true)}>
              {bookingText}
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center space-x-2">
            <Button size="sm" className="text-xs px-3 py-2 bg-accent hover:bg-accent/90 text-black font-bold" onClick={() => setIsQuoteOpen(true)}>
              {bookingText}
            </Button>
          </div>

          {/* Mobile Menu Button */}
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
          </nav>
        )}
      </div>

    </header>

      {/* Quote Form Popup */}
      {isQuoteOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setIsQuoteOpen(false)}>
          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsQuoteOpen(false)}
              className="absolute top-2 right-2 z-10 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <HeroQuoteForm />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
