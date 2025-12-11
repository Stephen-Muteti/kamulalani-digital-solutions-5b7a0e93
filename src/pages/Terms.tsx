import Layout from "@/components/layout/Layout";

const Terms = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="gradient-hero text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 animate-fade-in">
              Terms & Conditions
            </h1>
            <p className="text-lg text-muted animate-fade-in-up">
              Please read these terms carefully before using our services.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-slate max-w-none space-y-8">
              <div>
                <p className="text-muted-foreground mb-6">
                  Last updated: January 2024
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms and Conditions ("Terms") govern your use of services provided by Kamulalani Investments ("Company," "we," "us," or "our"). By engaging our services, you agree to be bound by these Terms.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">1. Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Kamulalani Investments provides cleaning consultancy services, including but not limited to commercial cleaning, residential cleaning, operational support, specialized cleaning, sanitation services, and staff training. The scope of services will be defined in individual service agreements.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">2. Service Agreements</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All services are subject to a written service agreement that outlines the specific scope, schedule, pricing, and terms applicable to your engagement. The service agreement, together with these Terms, constitutes the complete agreement between you and the Company.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">3. Payment Terms</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Payment terms are specified in your service agreement. Generally:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Invoices are due within 30 days unless otherwise specified</li>
                  <li>Late payments may incur additional charges</li>
                  <li>We reserve the right to suspend services for non-payment</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">4. Client Responsibilities</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  As a client, you agree to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Provide safe and reasonable access to the premises</li>
                  <li>Inform us of any hazards or special requirements</li>
                  <li>Secure valuables and sensitive items before service</li>
                  <li>Provide accurate contact and billing information</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">5. Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  While we maintain insurance coverage and exercise due care, our liability is limited to the value of services provided. We are not liable for pre-existing damage, normal wear and tear, or items not disclosed to us prior to service.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">6. Cancellation Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Cancellations must be made at least 24 hours before the scheduled service. Late cancellations or no-shows may be subject to a cancellation fee as specified in your service agreement.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">7. Confidentiality</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We maintain strict confidentiality regarding client premises, operations, and any proprietary information encountered during service delivery. Our staff are bound by confidentiality agreements.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">8. Modifications</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these Terms at any time. Changes will be communicated to existing clients and will take effect upon the next service engagement or renewal.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">9. Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms are governed by the laws of Kenya. Any disputes arising from these Terms or our services shall be resolved through arbitration in Nairobi, Kenya.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">10. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions regarding these Terms, please contact us at:
                </p>
                <p className="text-muted-foreground mt-2">
                  Email: info@kamulalani.com<br />
                  Phone: +254 700 000 000
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
