import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="container mx-auto px-4 py-6 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-primary">
        ⭐ TidyStar Cleaning
      </Link>
      <nav className="hidden md:flex space-x-8 items-center">
        <Link to="/faq" className="text-lg text-foreground hover:text-primary transition-colors">
          FAQ & Checklists
        </Link>
        <Button variant="default" className="text-lg" asChild>
          <Link to="/booking">Book Now</Link>
        </Button>
      </nav>
    </header>
  );
};

export default Header;