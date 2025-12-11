import Layout from "@/components/layout/Layout";
import { Target, Eye, Heart } from "lucide-react";

const About = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="gradient-hero text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 animate-fade-in">
              About Kamulalani
            </h1>
            <p className="text-lg text-muted animate-fade-in-up">
              A consultancy firm built on innovation, reliability, and a commitment to excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6">
              Our Story
            </h2>
            <div className="prose prose-slate max-w-none text-muted-foreground leading-relaxed space-y-4">
              <p>
                Kamulalani Investments was founded with a clear vision: to revolutionize the cleaning industry through technology and operational excellence. What started as a small consultancy has grown into a trusted partner for businesses and homeowners across Kenya.
              </p>
              <p>
                Our name, "Kamulalani," embodies our commitment to creating spaces where people can thrive. We believe that a clean, well-maintained environment is the foundation for productivity, health, and peace of mind.
              </p>
              <p>
                Today, we combine traditional cleaning expertise with modern technology to deliver solutions that are efficient, sustainable, and tailored to each client's unique needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-background rounded-xl border border-border animate-fade-in-up">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver innovative, technology-supported cleaning solutions that enhance the quality of life for our clients while maintaining the highest standards of professionalism and sustainability.
              </p>
            </div>

            <div className="p-6 bg-background rounded-xl border border-border animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <Eye className="h-6 w-6 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading cleaning consultancy in East Africa, recognized for our commitment to innovation, environmental responsibility, and exceptional service delivery.
              </p>
            </div>

            <div className="p-6 bg-background rounded-xl border border-border animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 bg-sage rounded-lg flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">Our Values</h3>
              <p className="text-muted-foreground leading-relaxed">
                Integrity, excellence, sustainability, and innovation guide everything we do. We treat every space as if it were our own and every client as a valued partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Note */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
              Our Team
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Behind Kamulalani Investments is a dedicated team of certified professionals who bring years of experience in facility management, cleaning operations, and business consulting. We're passionate about what we do and committed to delivering results that exceed expectations.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
