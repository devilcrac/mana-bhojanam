import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";
const PortfolioHero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-earth">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <div className="mb-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-warm bg-clip-text text-transparent" style={{fontFamily: 'Arial, sans-serif'}}>
            Mana Bhojanam LLP
          </h1>
          
          
          <p className="text-2xl md:text-3xl font-medium text-foreground/90 mb-2">
            Rooted in Tradition, Crafted for Wellness
          </p>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
        </div>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          Reviving ancient Indian wisdom for modern well-being through authentic, 
          handcrafted products that honor tradition while embracing sustainability.
        </p>       
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="warm" size="lg" className="text-lg px-8 py-6">
            Explore Our Story
          </Button>
          <Button variant="earth" size="lg" className="text-lg px-8 py-6">
            View Products
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioHero;