const Accreditation = () => {
  const accreditations = [
    {
      id: "accred-1",
      name: "ISO 9001",
      description: "Quality Management Systems",
      logo: "ISO"
    },
    {
      id: "accred-2",
      name: "PMI",
      description: "Project Management Institute",
      logo: "PMI"
    },
    {
      id: "accred-3", 
      name: "Microsoft",
      description: "Certified Learning Partner",
      logo: "MS"
    },
    {
      id: "accred-4",
      name: "AWS",
      description: "Training Partner",
      logo: "AWS"
    },
    {
      id: "accred-5",
      name: "Google",
      description: "Cloud Training Partner",
      logo: "GCP"
    },
    {
      id: "accred-6",
      name: "Salesforce",
      description: "Authorized Training Center",
      logo: "SF"
    },
    {
      id: "accred-7",
      name: "Adobe",
      description: "Certified Training Provider",
      logo: "AI"
    },
    {
      id: "accred-8",
      name: "CompTIA",
      description: "Authorized Partner",
      logo: "CT"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Our Global Accreditations & Partners
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We&apos;re proud to partner with leading technology companies and maintain 
            internationally recognized accreditations to ensure the highest quality 
            training standards.
          </p>
        </div>

        {/* Accreditation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 max-w-5xl mx-auto mb-12">
          {accreditations.map((accreditation) => (
            <div 
              key={accreditation.id}
              className="group flex flex-col items-center text-center p-6 rounded-2xl bg-background border border-border/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Logo Placeholder */}
              <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                <span className="text-2xl font-bold text-muted-foreground group-hover:text-accent transition-colors">
                  {accreditation.logo}
                </span>
              </div>
              
              {/* Accreditation Info */}
              <h3 className="font-semibold text-foreground text-lg mb-1 group-hover:text-accent transition-colors">
                {accreditation.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-tight">
                {accreditation.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="border-t border-border/40 pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">
                15+
              </div>
              <div className="text-sm text-muted-foreground">
                Global Partners
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">
                25+
              </div>
              <div className="text-sm text-muted-foreground">
                Certifications
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">
                50+
              </div>
              <div className="text-sm text-muted-foreground">
                Countries
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">
                99%
              </div>
              <div className="text-sm text-muted-foreground">
                Pass Rate
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 p-8 rounded-2xl bg-background border border-border/40">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Industry-Recognized Certifications
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our courses lead to globally recognized certifications that are valued by employers 
            worldwide, giving you the competitive edge in today&apos;s job market.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/certifications" 
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border/40 text-foreground font-semibold hover:bg-muted/50 transition-colors"
            >
              View All Certifications
            </a>
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors"
            >
              Get Certified Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accreditation;

