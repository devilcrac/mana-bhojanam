import PortfolioHero from "./PortfolioHero";
import BrandOverview from "./BrandOverview";
import ProductCategories from "./ProductCategories";
import BrandPhilosophy from "./BrandPhilosophy";
import TargetAudience from "./TargetAudience";
import MarketingDistribution from "./MarketingDistribution";
import SocialImpact from "./SocialImpact";
import QualityManufacturing from "./QualityManufacturing";

const Portfolio = () => {
  return (
    <div className="min-h-screen">
      <PortfolioHero />
      <BrandOverview />
      <ProductCategories />
      <BrandPhilosophy />
      <TargetAudience />
      <MarketingDistribution />
      <SocialImpact />
      <QualityManufacturing />
    </div>
  );
};

export default Portfolio;