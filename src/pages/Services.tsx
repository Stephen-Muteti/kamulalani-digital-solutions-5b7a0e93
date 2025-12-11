import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Building2, Home, Cog, Sparkles, Shield, Users, 
  CheckCircle, ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Commercial Cleaning",
    description: "Comprehensive cleaning solutions designed for offices, retail spaces, warehouses, and industrial facilities.",
    features: [
      "Daily, weekly, or monthly cleaning schedules",
      "After-hours cleaning to minimize disruption",
      "Customized cleaning protocols",
      "Quality assurance inspections",
    ],
  },
  {
    icon: Home,
    title: "Residential Services",
    description: "Professional home cleaning tailored to your lifestyle and preferences.",
    features: [
      "Regular housekeeping programs",
      "Deep cleaning services",
      "Move-in/move-out cleaning",
      "Post-renovation cleanup",
    ],
  },
  {
    icon: Cog,
    title: "Operational Support",
    description: "End-to-end facility management consulting to optimize your cleaning operations.",
    features: [
      "Workflow analysis and optimization",
      "Vendor management",
      "Budget planning and cost control",
      "Performance tracking systems",
    ],
  },
  {
    icon: Sparkles,
    title: "Specialized Cleaning",
    description: "Expert cleaning for environments with unique requirements and standards.",
    features: [
      "Medical facility cleaning",
      "Data center and server room cleaning",
      "Laboratory decontamination",
      "Cleanroom maintenance",
    ],
  },
  {
    icon: Shield,
    title: "Sanitation Services",
    description: "Advanced disinfection and sanitation protocols for health-conscious environments.",
    features: [
      "Electrostatic disinfection",
      "Air quality management",
      "Pathogen control programs",
      "Compliance documentation",
    ],
  },
  {
    icon: Users,
    title: "Staff Training",
    description: "Professional development programs for in-house cleaning teams.",
    features: [
      "Best practices workshops",
      "Equipment handling certification",
      "Safety and compliance training",
      "Quality standards education",
    ],
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="gradient-hero text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 animate-fade-in">
              Our Services
            </h1>
            <p className="text-lg text-muted animate-fade-in-up">
              Technology-driven cleaning solutions tailored to your unique needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {services.map((service, index) => (
              <div 
                key={service.title}
                className={`grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                    <service.icon className="h-7 w-7 text-secondary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="aspect-video bg-card rounded-xl border border-border flex items-center justify-center">
                    <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center">
                      <service.icon className="h-10 w-10 text-secondary" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-muted-foreground mb-8">
              Every space is unique. Let's discuss how we can create a tailored cleaning program for your specific requirements.
            </p>
            <Button asChild variant="corporate" size="xl">
              <Link to="/contact">
                Get in Touch
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
