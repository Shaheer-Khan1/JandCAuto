import { Car, Facebook, Star, Phone, Mail, MapPin, Settings } from "lucide-react";
import { SiGoogle, SiYelp } from "react-icons/si";
import { Link } from "wouter";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Car className="text-accent text-2xl" />
                <div>
                  <h3 className="text-xl font-bold text-white">J&L Auto Inc</h3>
                  <p className="text-sm text-gray-300">Quality Service Since 1995</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Your trusted automotive service provider with over 25 years of experience. 
                We're committed to keeping your vehicle running safely and efficiently with honest, 
                reliable service you can count on.
              </p>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="text-gray-300 hover:text-accent transition-colors"
                  data-testid="link-facebook"
                >
                  <Facebook className="text-xl" />
                </a>
                <a 
                  href="#" 
                  className="text-gray-300 hover:text-accent transition-colors"
                  data-testid="link-google"
                >
                  <SiGoogle className="text-xl" />
                </a>
                <a 
                  href="#" 
                  className="text-gray-300 hover:text-accent transition-colors"
                  data-testid="link-yelp"
                >
                  <SiYelp className="text-xl" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <button 
                    onClick={() => scrollToSection("home")} 
                    className="hover:text-accent transition-colors"
                    data-testid="footer-link-home"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("about")} 
                    className="hover:text-accent transition-colors"
                    data-testid="footer-link-about"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("services")} 
                    className="hover:text-accent transition-colors"
                    data-testid="footer-link-services"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("gallery")} 
                    className="hover:text-accent transition-colors"
                    data-testid="footer-link-gallery"
                  >
                    Gallery
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("contact")} 
                    className="hover:text-accent transition-colors"
                    data-testid="footer-link-contact"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <Link 
                    href="/admin" 
                    className="flex items-center space-x-1 text-gray-400 hover:text-accent transition-colors text-sm"
                    data-testid="footer-link-admin"
                  >
                    <Settings className="h-3 w-3" />
                    <span>Admin</span>
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="flex items-center space-x-2">
                  <Phone className="text-accent h-4 w-4" />
                  <span data-testid="footer-phone">(555) 123-4567</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="text-accent h-4 w-4" />
                  <span data-testid="footer-email">info@jlauto.com</span>
                </li>
                <li className="flex items-start space-x-2">
                  <MapPin className="text-accent h-4 w-4 mt-1" />
                  <span data-testid="footer-address">
                    123 Main Street<br />Anytown, ST 12345
                  </span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p data-testid="footer-copyright">&copy; 2024 J&L Auto Inc. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
