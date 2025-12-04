import HeroSection from "@/components/HeroSection";
import QuoteSection from "@/components/QuoteSection";
import BenefitsSection from "@/components/BenefitsSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <QuoteSection />
      <BenefitsSection />
      <FacilitiesSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
