import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Store, Globe, BarChart3, Target, TrendingUp } from "lucide-react";

const MarketingDistribution = () => {
  const channels = [
    {
      icon: <Store className="w-8 h-8" />,
      title: "Stockist Network",
      description: "Strategic partnerships with health stores, organic retailers, and wellness centers",
      features: [
        "1000+ retail partners across India",
        "Premium health store specialist",
        "Wellness center partnerships"
      ],
      status: "Active"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Direct-to-Consumer (D2C)",
      description: "Our primary channel for building direct relationships with customers",
      features: [
        "E-commerce website platform",
        "Mobile app for seamless shopping",
        "Subscription box services",
        "Personalized wellness plans"
      ],
      status: "Primary"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Global Expansion",
      description: "Strategic expansion to serve international markets and diaspora communities",
      features: [
        "US and Canada market entry",
        "UK and EU expansion plans",
        "Australia and New Zealand focus",
        "Middle East wellness market"
      ],
      status: "Planned"
    }
  ];

  const marketingStrategies = [
    {
      strategy: "Digital Marketing",
      tactics: [
        "SEO-optimized content marketing",
        "Social media wellness communities",
        "Influencer partnerships with wellness experts",
        "Email marketing automation"
      ]
    },
    {
      strategy: "Traditional Marketing",
      tactics: [
        "Wellness magazine partnerships",
        "Health expo participation",
        "Ayurvedic conference sponsorships",
        "Local community events"
      ]
    },
    {
      strategy: "Partnership Marketing",
      tactics: [
        "Yoga studio collaborations",
        "Healthcare provider partnerships",
        "Corporate wellness programs",
        "Educational institution tie-ups"
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Marketing & Distribution
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our hybrid marketing model combines traditional retail partnerships 
            with direct-to-consumer excellence and global expansion vision.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {channels.map((channel, index) => (
            <Card key={index} className="group hover:shadow-warm transition-all duration-300 bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                    {channel.icon}
                  </div>
                  <Badge 
                    variant={channel.status === "Primary" ? "default" : channel.status === "Active" ? "secondary" : "outline"}
                    className="text-xs"
                  >
                    {channel.status}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-foreground mb-3">
                  {channel.title}
                </CardTitle>
                <p className="text-muted-foreground leading-relaxed">
                  {channel.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {channel.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground flex items-center space-x-3">
              <BarChart3 className="w-8 h-8 text-primary" />
              <span>Sales Performance Dashboard</span>
            </h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Our digital dashboard provides real-time insights into sales performance, 
              customer behavior, and market trends across all channels.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-earth p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-foreground">₹50+Cr</div>
                <div className="text-sm text-muted-foreground">Annual Revenue</div>
              </div>
              <div className="bg-gradient-earth p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-foreground">1000+</div>
                <div className="text-sm text-muted-foreground">Stockist Partners</div>
              </div>
              <div className="bg-gradient-earth p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-foreground">85%</div>
                <div className="text-sm text-muted-foreground">Customer Retention</div>
              </div>
              <div className="bg-gradient-earth p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-foreground">25%</div>
                <div className="text-sm text-muted-foreground">YoY Growth</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground flex items-center space-x-3">
              <Target className="w-8 h-8 text-primary" />
              <span>Marketing Strategies</span>
            </h3>
            <div className="space-y-6">
              {marketingStrategies.map((strategy, index) => (
                <div key={index} className="bg-card border border-border rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-foreground mb-4">
                    {strategy.strategy}
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {strategy.tactics.map((tactic, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{tactic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-earth rounded-2xl p-8 text-center">
          <h3 className="text-3xl font-bold mb-4 text-foreground">
            Global Expansion Vision
          </h3>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-6">
            Our strategic roadmap includes entering key international markets where 
            there's growing interest in Ayurvedic and traditional wellness practices, 
            particularly among Indian diaspora communities and wellness enthusiasts.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="px-4 py-2">North America</Badge>
            <Badge variant="outline" className="px-4 py-2">Europe</Badge>
            <Badge variant="outline" className="px-4 py-2">Australia</Badge>
            <Badge variant="outline" className="px-4 py-2">Middle East</Badge>
            <Badge variant="outline" className="px-4 py-2">Southeast Asia</Badge>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketingDistribution;