import HeroSection from "@/components/HeroSection";
import RuptureSection from "@/components/RuptureSection";
import MechanismSection from "@/components/MechanismSection";
import SecuritySection from "@/components/SecuritySection";
import ResultsSection from "@/components/ResultsSection";
import SocialProofSection from "@/components/SocialProofSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <HeroSection />
      <RuptureSection />
      <MechanismSection />
      <SecuritySection />
      <ResultsSection />
      <SocialProofSection />
      <GuaranteeSection />
      <CTASection />

      <footer className="py-12 border-t border-border">
        <div className="container text-center">
          <span className="font-display text-2xl text-gradient-gold">BLACK SCALE</span>
          <p className="font-body text-xs text-muted-foreground mt-3 tracking-widest uppercase">
            Performance Subterrânea © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
