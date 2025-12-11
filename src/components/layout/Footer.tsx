import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-foreground rounded-lg flex items-center justify-center">
                <span className="text-primary font-display font-bold text-xl">K</span>
              </div>
              <div>
                <span className="font-display font-semibold text-lg">Kamulalani</span>
                <span className="block text-xs text-muted -mt-1">Investments</span>
              </div>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Technology-supported cleaning solutions and operational support for homes and businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted hover:text-primary-foreground transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-muted hover:text-primary-foreground transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="text-muted hover:text-primary-foreground transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted hover:text-primary-foreground transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy" className="text-muted hover:text-primary-foreground transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="text-muted hover:text-primary-foreground transition-colors">Terms & Conditions</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+254 714 262 174</span>
              </li>
              <li className="flex items-center gap-2 text-muted">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>info@kamulalani.com</span>
              </li>
              <li className="flex items-start gap-2 text-muted">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>Makueni, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-secondary">
          <p className="text-center text-sm text-muted">
            © {currentYear} Kamulalani Investments. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
