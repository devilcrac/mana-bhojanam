import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Users, Lightbulb, Leaf } from "lucide-react";
import socialImage from "@/assets/social-impact.jpg";

const SocialImpact = () => {
  const initiatives = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Rural Women Empowerment",
      description: "Creating sustainable employment opportunities for women in rural communities through traditional craft preservation",
      impact: "1000+ women employed",
      details: [
        "Direct employment in product creation",
        "Skill development workshops",
        "Fair wage guarantee",
        "Flexible working arrangements"
      ]
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Mental Wellness Campaigns",
      description: "Promoting mental health awareness through traditional wellness practices and community support programs",
      impact: "10,000+ lives touched",
      details: [
        "Free wellness workshops",
        "Mental health awareness campaigns",
        "Community support groups",
        "Traditional therapy promotion"
      ]
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Wellness Influencer Partnerships",
      description: "Collaborating with authentic wellness practitioners to spread awareness about traditional health practices",
      impact: "50+ partnerships",
      details: [
        "Authentic practitioner collaborations",
        "Educational content creation",
        "Workshop facilitation",
        "Community building initiatives"
      ]
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Sustainable Agriculture Support",
      description: "Supporting organic farmers and promoting sustainable agricultural practices in rural communities",
      impact: "200+ farmers supported",
      details: [
        "Organic farming training",
        "Direct procurement partnerships",
        "Sustainable practice education",
        "Market access facilitation"
      ]
    }
  ];

  const metrics = [
    { label: "Women Employed", value: "1000+", description: "Rural women gainfully employed" },
    { label: "Communities Served", value: "50+", description: "Villages and rural communities" },
    { label: "Farmers Supported", value: "200+", description: "Organic farmers in our network" },
    { label: "Lives Impacted", value: "10,000+", description: "Through wellness initiatives" }
  ];

  return (
    <section className="py-20 bg-gradient-earth">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Social Impact
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our commitment to social responsibility goes beyond business success. 
            We believe in creating positive change in communities while preserving 
            traditional knowledge and supporting sustainable livelihoods.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src={socialImage} 
              alt="Rural women working with traditional ingredients" 
              className="rounded-lg shadow-warm w-full"
            />
          </div>
          
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground">
              Empowering Communities
            </h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              At the heart of our mission lies a deep commitment to empowering 
              rural communities, especially women, by providing sustainable employment 
              opportunities that honor traditional skills and knowledge.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((metric, index) => (
                <div key={index} className="bg-background rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {metric.value}
                  </div>
                  <div className="text-sm font-medium text-foreground mb-1">
                    {metric.label}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {metric.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {initiatives.map((initiative, index) => (
            <Card key={index} className="group hover:shadow-warm transition-all duration-300 bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                    {initiative.icon}
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {initiative.impact}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-foreground mb-3">
                  {initiative.title}
                </CardTitle>
                <p className="text-muted-foreground leading-relaxed">
                  {initiative.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {initiative.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{detail}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-background rounded-2xl p-8">
          <h3 className="text-3xl font-bold mb-6 text-foreground text-center">
            Our Social Impact Goals
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2027</div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Employment Goal</h4>
              <p className="text-muted-foreground">
                Employ 1,000+ rural women across 100+ villages
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">6000</div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Training Hours</h4>
              <p className="text-muted-foreground">
                Skill development and wellness education
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialImpact;