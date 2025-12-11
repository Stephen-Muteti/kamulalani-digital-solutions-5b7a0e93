import { Phone, Mail, Clock, MapPin } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-primary text-primary-foreground py-2 text-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <a 
              href="tel:+254700000000" 
              className="flex items-center gap-1.5 hover:text-muted transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">+254 714 262 174</span>
            </a>
            <a 
              href="mailto:info@kamulalani.com" 
              className="flex items-center gap-1.5 hover:text-muted transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">info@kamulalani.com</span>
            </a>
            <div className="hidden md:flex items-center gap-1.5 text-muted">
              <Clock className="h-3.5 w-3.5" />
              <span>Mon - Fri: 8:00 AM - 6:00 PM</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-1.5 text-muted">
            <MapPin className="h-3.5 w-3.5" />
            <span>Makueni, Kenya</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
