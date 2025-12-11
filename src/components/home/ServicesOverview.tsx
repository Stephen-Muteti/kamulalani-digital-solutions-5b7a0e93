import { Link } from "react-router-dom";
import { Building2, Home, Cog, Sparkles, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Building2,
    title: "Commercial Cleaning",
    description: "Comprehensive cleaning solutions for offices, retail spaces, and industrial facilities with minimal disruption to your operations.",
  },
  {
    icon: Home,
    title: "Residential Services",
    description: "Tailored home cleaning programs designed around your schedule, ensuring a pristine living environment.",
  },
  {
    icon: Cog,
    title: "Operational Support",
    description: "End-to-end facility management and operational consulting to optimize your cleaning workflows.",
  },
  {
    icon: Sparkles,
    title: "Specialized Cleaning",
    description: "Expert solutions for specialized environments including medical facilities, data centers, and laboratories.",
  },
  {
    icon: Shield,
    title: "Sanitation Services",
    description: "Advanced disinfection and sanitation protocols ensuring health compliance and safety standards.",
  },
  {
    icon: Users,
    title: "Staff Training",
    description: "Professional training programs for in-house cleaning teams on best practices and modern techniques.",
  },
];

const ServicesOverview = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground mb-4">
            Comprehensive Cleaning Solutions
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From residential to commercial spaces, we deliver technology-enhanced cleaning services that exceed expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-6 bg-card rounded-xl border border-border hover:shadow-card-hover transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                <service.icon className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="corporate" size="lg">
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
