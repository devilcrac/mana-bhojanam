import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import productsImage from "@/assets/products-collection.jpg";

const ProductCategories = () => {
  const categories = [
    {
      title: "Organic Processed Food Products",
      description: "Premium organic grains, pulses, and traditional food ingredients sourced directly from organic farms.",
      products: ["Ancient Grain Mixes", "Organic Millets", "Traditional Pulses", "Heritage Rice Varieties"],
      highlight: "FSSAI Certified"
    },
    {
      title: "Wellness Blends",
      description: "Functional nutrition blends crafted with Ayurvedic principles for specific health benefits.",
      products: ["Immunity Boosters", "Digestive Wellness", "Energy Blends", "Stress Relief Formulas"],
      highlight: "Lab Tested"
    },
    {
      title: "Clean Beauty",
      description: "Natural skincare and personal care products made with traditional herbs and oils.",
      products: ["Herbal Face Packs", "Natural Hair Oils", "Ayurvedic Soaps", "Essential Oil Blends"],
      highlight: "Chemical-Free"
    },
    {
      title: "Spiritual Offerings",
      description: "Sacred products for meditation, prayer, and spiritual practices rooted in Indian traditions.",
      products: ["Incense Sticks", "Sacred Oils", "Meditation Accessories", "Pooja Essentials"],
      highlight: "Handcrafted"
    }
  ];

  const signatures = [
    "Functional Nutrition Blends - Customized wellness solutions",
    "Eco-Friendly Gifting Hampers - Sustainable celebration packages",
    "Monthly Subscription Boxes - Curated wellness journeys",
    "Corporate Wellness Programs - Employee health initiatives"
  ];

  return (
    <section className="py-20 bg-gradient-earth">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Product Categories
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive range of wellness products, each category 
            carefully curated to support your journey toward holistic health.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {categories.map((category, index) => (
            <Card key={index} className="group hover:shadow-warm transition-all duration-300 bg-card">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-xl text-foreground">{category.title}</CardTitle>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {category.highlight}
                  </Badge>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {category.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {category.products.map((product, idx) => (
                    <div key={idx} className="text-sm text-muted-foreground bg-muted/50 px-3 py-2 rounded-md">
                      {product}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src={productsImage} 
              alt="Mana Bhojanam Product Collection" 
              className="rounded-lg shadow-warm w-full"
            />
          </div>
          
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground">Signature Offerings</h3>
            <div className="space-y-4">
              {signatures.map((signature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {signature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;