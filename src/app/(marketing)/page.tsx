import { ContactSection } from "@/components/landing/contact-section";
import { CTASection } from "@/components/landing/cta-section";
import { HeroSection } from "@/components/landing/hero-section";
import { BentoFeatures } from "@/components/landing/bento-features";
import { SocialProof } from "@/components/landing/social-proof";
import { PricingSection } from "@/components/landing/pricing-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";

export default function MarketingPage() {
  return (
    <>
      <HeroSection />
      <SocialProof />
      <BentoFeatures />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
