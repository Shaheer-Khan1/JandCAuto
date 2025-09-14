import { useState } from "react";
import { Link } from "wouter";
import { Car, Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <Car className="text-primary text-2xl" />
            <div>
              <h1 className="text-xl font-bold text-primary">J&L Auto Inc</h1>
              <p className="text-xs text-muted-foreground">Quality Service Since 1995</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection("home")} 
              className="nav-item text-foreground font-medium"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("about")} 
              className="nav-item text-foreground font-medium"
              data-testid="nav-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("services")} 
              className="nav-item text-foreground font-medium"
              data-testid="nav-services"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection("gallery")} 
              className="nav-item text-foreground font-medium"
              data-testid="nav-gallery"
            >
              Gallery
            </button>
            <button 
              onClick={() => scrollToSection("contact")} 
              className="nav-item text-foreground font-medium"
              data-testid="nav-contact"
            >
              Contact
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="bg-accent text-accent-foreground px-4 py-2 rounded-md font-medium hover:bg-accent/90 transition-colors"
              data-testid="button-get-quote"
            >
              Get Quote
            </button>
            <Link 
              href="/admin" 
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-admin"
            >
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-foreground" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-left nav-item text-foreground font-medium"
                data-testid="nav-mobile-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-left nav-item text-foreground font-medium"
                data-testid="nav-mobile-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="text-left nav-item text-foreground font-medium"
                data-testid="nav-mobile-services"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("gallery")}
                className="text-left nav-item text-foreground font-medium"
                data-testid="nav-mobile-gallery"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-left nav-item text-foreground font-medium"
                data-testid="nav-mobile-contact"
              >
                Contact
              </button>
              <Link 
                href="/admin" 
                className="text-left text-sm text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-mobile-admin"
              >
                Admin Panel
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
