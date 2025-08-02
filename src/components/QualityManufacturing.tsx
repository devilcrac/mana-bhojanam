import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Microscope, Factory, FileText } from "lucide-react";

const QualityManufacturing = () => {
  const qualityMeasures = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "FSSAI Registration",
      description: "Fully compliant with Food Safety and Standards Authority of India regulations",
      certifications: ["FSSAI License", "Food Safety Compliance", "Regular Audits"]
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      title: "Laboratory Testing",
      description: "Comprehensive testing protocols ensuring purity and potency of all products",
      certifications: ["Third-party Lab Testing", "Microbiological Analysis", "Heavy Metal Screening"]
    }
  ];

  const manufacturingProcess = [
    {
      step: "1",
      title: "Raw Material Sourcing",
      description: "Direct partnerships with certified organic farmers and traditional suppliers"
    },
    {
      step: "2",
      title: "Quality Inspection",
      description: "Rigorous incoming material testing for purity, potency, and authenticity"
    },
    {
      step: "3",
      title: "Traditional Processing",
      description: "Time-honored preparation methods combined with modern hygiene standards"
    },
    {
      step: "4",
      title: "Proprietary Formulation",
      description: "Research-backed formulations respecting traditional ratios and combinations"
    },
    {
      step: "5",
      title: "Quality Control",
      description: "Multi-stage testing throughout production to ensure consistency and safety"
    },
    {
      step: "6",
      title: "Eco-Friendly Packaging",
      description: "Sustainable packaging solutions that preserve product integrity"
    }
  ];

  const futureCertifications = [
    {
      cert: "Ayurvedic Certification",
      timeline: "2024 Q4",
      description: "Formal recognition of Ayurvedic authenticity and compliance"
    },
    {
      cert: "ISO 9001:2015",
      timeline: "2025 Q1",
      description: "International quality management system certification"
    },
   
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Quality Assurance & Manufacturing
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our unwavering commitment to quality combines traditional wisdom with 
            modern scientific validation, ensuring every product meets the highest 
            standards of purity, potency, and safety.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {qualityMeasures.map((measure, index) => (
            <Card key={index} className="group hover:shadow-warm transition-all duration-300 bg-card border-border">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                    {measure.icon}
                  </div>
                  <CardTitle className="text-xl text-foreground">
                    {measure.title}
                  </CardTitle>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {measure.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {measure.certifications.map((cert, idx) => (
                    <Badge key={idx} variant="secondary" className="bg-primary/10 text-primary">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground flex items-center space-x-3">
              <Factory className="w-8 h-8 text-primary" />
              <span>Manufacturing Process</span>
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our manufacturing process seamlessly blends traditional methods with 
              modern quality controls, ensuring authenticity while meeting 
              contemporary safety standards.
            </p>
            <div className="space-y-4">
              {manufacturingProcess.map((process, index) => (
                <div key={index} className="flex items-start space-x-4 bg-gradient-earth p-4 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                    {process.step}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {process.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {process.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground flex items-center space-x-3">
              <FileText className="w-8 h-8 text-primary" />
              <span>Future Certifications</span>
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our roadmap includes obtaining prestigious certifications that will 
              further validate our commitment to quality, authenticity, and 
              sustainable practices.
            </p>
            <div className="space-y-4">
              {futureCertifications.map((cert, index) => (
                <Card key={index} className="bg-card border-border">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-foreground">
                        {cert.cert}
                      </h4>
                      <Badge variant="outline" className="text-xs">
                        {cert.timeline}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {cert.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-earth rounded-2xl p-8">
          <h3 className="text-3xl font-bold mb-6 text-foreground text-center">
            Manufacturing Partners & Compliance
          </h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Certified Partners</h4>
              <p className="text-muted-foreground">
                All manufacturing partners meet stringent quality standards
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Quality Monitoring</h4>
              <p className="text-muted-foreground">
                Continuous monitoring throughout the production process
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">Zero</div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Compromise</h4>
              <p className="text-muted-foreground">
                No compromise on quality, authenticity, or safety standards
              </p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Our commitment to excellence extends beyond our products to every aspect 
              of our operations, ensuring that each item carrying the Mana Bhojanam 
              name represents the highest standards of quality and authenticity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityManufacturing;