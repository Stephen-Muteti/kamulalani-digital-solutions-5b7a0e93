import { Award, Clock, Leaf, Lightbulb } from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Technology-First Approach",
    description: "We leverage cutting-edge tools and software to deliver consistent, trackable results.",
  },
  {
    icon: Clock,
    title: "Reliability & Efficiency",
    description: "Our streamlined processes ensure timely service delivery without compromising quality.",
  },
  {
    icon: Leaf,
    title: "Eco-Conscious Methods",
    description: "Sustainable cleaning practices that protect both your space and the environment.",
  },
  {
    icon: Award,
    title: "Certified Excellence",
    description: "Industry-certified professionals committed to the highest standards of cleanliness.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground mb-6">
              A Partner You Can Trust
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Kamulalani Investments combines expertise, technology, and dedication to deliver cleaning solutions that transform spaces and exceed client expectations. We're not just a service provider—we're your strategic partner in maintaining pristine environments.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={feature.title}
                  className="flex gap-4 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative p-6">
            <div className="aspect-square bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl flex items-center justify-center">
              <div className="w-3/4 h-3/4 bg-primary/5 rounded-xl border border-border flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="text-5xl md:text-6xl font-display font-bold text-primary mb-2">10+</div>
                  <p className="text-muted-foreground">Years of Experience</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 bg-card p-4 rounded-xl shadow-card border border-border">
              <div className="text-2xl font-bold text-secondary">500+</div>
              <p className="text-sm text-muted-foreground">Happy Clients</p>
            </div>
            <div className="absolute top-0 right-0 bg-card p-4 rounded-xl shadow-card border border-border">
              <div className="text-2xl font-bold text-secondary">98%</div>
              <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
