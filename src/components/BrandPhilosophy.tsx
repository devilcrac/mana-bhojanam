import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Recycle, HandHeart, GraduationCap } from "lucide-react";

const BrandPhilosophy = () => {
  const pillars = [
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: "Revival of Traditional Wisdom",
      description: "We research, preserve, and adapt ancient Ayurvedic formulations and traditional Indian wellness practices for modern applications.",
      details: [
        "Ancient text research and validation",
        "Collaboration with Ayurvedic experts",
        "Modern scientific backing",
        "Cultural heritage preservation"
      ]
    },
    {
      icon: <Recycle className="w-12 h-12" />,
      title: "Sustainable Sourcing",
      description: "Our commitment to environmental responsibility drives every sourcing decision, supporting organic farming and eco-friendly practices.",
      details: [
        "Direct farmer partnerships",
        "Organic certification support",
        "Biodiversity conservation",
        "Carbon footprint reduction"
      ]
    },
    {
      icon: <HandHeart className="w-12 h-12" />,
      title: "Handmade & Chemical-Free",
      description: "Every product is crafted with care using traditional methods, ensuring purity and maintaining the authentic essence of ingredients.",
      details: [
        "No synthetic additives",
        "Traditional processing methods",
        "Quality control at every step",
        "Artisan skill preservation"
      ]
    },
    {
      icon: <GraduationCap className="w-12 h-12" />,
      title: "Consumer Education",
      description: "We believe in empowering our customers with knowledge about ingredients, benefits, and proper usage for optimal wellness outcomes.",
      details: [
        "Detailed product information",
        "Usage guidelines and tips",
        "Wellness education content",
        "Community workshops"
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our Philosophy
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Built on four foundational pillars, our philosophy guides every aspect 
            of our business, from product development to customer relationships.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, index) => (
            <Card key={index} className="group hover:shadow-warm transition-all duration-500 bg-card border-border hover:border-primary/30">
              <CardContent className="p-8">
                <div className="text-primary mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground text-center">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6 text-center">
                  {pillar.description}
                </p>
                <div className="space-y-3">
                  {pillar.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{detail}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center bg-gradient-earth rounded-2xl p-12">
          <h3 className="text-3xl font-bold mb-6 text-foreground">
            Our Commitment to Authenticity
          </h3>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Every product at Mana Bhojanam LLP is a testament to our unwavering 
            commitment to authenticity. We honor the wisdom of our ancestors while 
            embracing modern quality standards, ensuring that each item carries the 
            true essence of traditional Indian wellness practices.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrandPhilosophy;