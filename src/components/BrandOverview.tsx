import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Heart, Globe, Users } from "lucide-react";

const BrandOverview = () => {
  const values = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Traditional Wisdom",
      description: "Preserving ancient Ayurvedic knowledge for modern wellness"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Holistic Health",
      description: "Complete well-being through mind, body, and spirit balance"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Sustainable Practices",
      description: "Eco-conscious sourcing and production methods"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Impact",
      description: "Empowering rural communities and women artisans"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our Brand Story
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At Mana Bhojanam LLP, we bridge the wisdom of ancient Indian traditions 
            with the needs of contemporary wellness seekers, creating products that 
            nourish both body and soul.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <Card key={index} className="group hover:shadow-warm transition-all duration-300 bg-card border-border">
              <CardContent className="p-8 text-center">
                <div className="text-primary mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground">Our Mission</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              To revive and preserve ancient Indian wellness traditions by creating 
              authentic, sustainable products that promote holistic health and 
              well-being for modern families.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are committed to empowering rural communities, especially women, 
              while maintaining the highest standards of quality and authenticity 
              in every product we create.
            </p>
          </div>
          
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground">Our Vision</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              To become a globally recognized brand that seamlessly blends ancient 
              wisdom with modern science, making traditional wellness accessible 
              to conscious consumers worldwide.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We envision a world where traditional knowledge is valued, preserved, 
              and integrated into contemporary lifestyles for optimal health and 
              environmental harmony.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandOverview;