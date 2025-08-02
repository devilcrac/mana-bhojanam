import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Heart, Sparkles, Leaf } from "lucide-react";
import productsImage from "@/assets/products-collection.jpg";

const TargetAudience = () => {
  const audiences = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Health-Conscious Families",
      description: "Families seeking natural, organic alternatives for everyday wellness",
      characteristics: [
        "Ages 30-55 with children",
        "Household income ₹8L+ annually",
        "Urban and semi-urban locations",
        "Values quality over convenience"
      ],
      needs: [
        "Safe, natural products for family",
        "Trusted quality assurance",
        "Educational content on wellness",
        "Sustainable lifestyle choices"
      ]
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Women Wellness Seekers",
      description: "Women aged 25-50 prioritizing holistic health and self-care",
      characteristics: [
        "Professional or homemaker",
        "Health and beauty conscious",
        "Active on social media",
        "Values authentic experiences"
      ],
      needs: [
        "Natural beauty and wellness products",
        "Stress management solutions",
        "Community and support",
        "Convenient subscription options"
      ]
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Spiritual Seekers",
      description: "Individuals on a spiritual journey seeking authentic traditional products",
      characteristics: [
        "Practices meditation/yoga",
        "Interested in Eastern philosophy",
        "Values mindful living",
        "Seeks authentic experiences"
      ],
      needs: [
        "Authentic spiritual products",
        "Connection to tradition",
        "Mindful consumption choices",
        "Educational content on practices"
      ]
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Conscious Consumers",
      description: "Environmentally aware consumers choosing sustainable brands",
      characteristics: [
        "Educated and aware",
        "Environmental consciousness",
        "Values ethical practices",
        "Willing to pay premium for quality"
      ],
      needs: [
        "Sustainable packaging",
        "Transparent sourcing",
        "Social impact visibility",
        "Brand values alignment"
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-earth">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our Community
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Understanding our diverse audience helps us create products and 
            experiences that truly resonate with their wellness journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {audiences.map((audience, index) => (
            <Card key={index} className="group hover:shadow-warm transition-all duration-300 bg-card">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                    {audience.icon}
                  </div>
                  <CardTitle className="text-xl text-foreground">
                    {audience.title}
                  </CardTitle>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {audience.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Characteristics</h4>
                    <ul className="space-y-2">
                      {audience.characteristics.map((char, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span>{char}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Key Needs</h4>
                    <ul className="space-y-2">
                      {audience.needs.map((need, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span>{need}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center bg-background rounded-2xl p-8">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground">
              Market Positioning
            </h3>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Primary Market</h4>
                <p className="text-muted-foreground">
                  Urban India (Tier 1 & 2 cities) - Health-conscious families and 
                  wellness enthusiasts seeking authentic traditional products
                </p>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Secondary Market</h4>
                <p className="text-muted-foreground">
                  Global Indian diaspora and international wellness enthusiasts 
                  interested in Ayurvedic and traditional Indian wellness practices
                </p>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Emerging Market</h4>
                <p className="text-muted-foreground">
                  Corporate wellness programs and B2B partnerships with health 
                  and wellness service providers
                </p>
              </div>
            </div>
          </div>
          
          <div>
            <img 
              src={productsImage} 
              alt="Wellness Lifestyle" 
              className="rounded-lg shadow-warm w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;