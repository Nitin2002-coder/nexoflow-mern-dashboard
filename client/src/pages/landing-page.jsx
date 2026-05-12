import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { CTASection } from "@/components/landing/cta-section";

export function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-transparent">      
      <main className="flex-1 bg-transparent">
        <HeroSection />
        <FeaturesSection />
        <CTASection />
      </main>
    </div>
  );
}
