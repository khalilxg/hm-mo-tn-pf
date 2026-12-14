import { Header } from "@/components/header"
import { DisclaimerBanner } from "@/components/disclaimer-banner"
import { HeroSection } from "@/components/hero-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { AnimatedFeaturesSection } from "@/components/animated-features-section"
import { EnterpriseSection } from "@/components/enterprise-section"
import { DisclaimerSection } from "@/components/disclaimer-section"
import { PricingSection } from "@/components/pricing-section"
import { FAQSection } from "@/components/faq-section"
import { AnimatedCTASection } from "@/components/animated-cta-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { DonationThanksBanner } from "@/components/donation-button"
import { ParallaxBand, ParallaxScripts } from "@/components/parallax"
import { MotionEffects } from "@/components/motion-effects"

export default function HomePage() {
  return (
    <div className="mz" dir="rtl">
      <DisclaimerBanner />
      <Header />
      <DonationThanksBanner />
      <main>
        <HeroSection />
        <ParallaxBand src="/img/circuit.jpg" width={1400} height={900} position="top" />
        <HowItWorksSection />
        <AnimatedFeaturesSection />
        <ParallaxBand src="/img/trails.jpg" width={1400} height={1400} speed={0.2} />
        <EnterpriseSection />
        <DisclaimerSection />
        <PricingSection />
        <ParallaxBand src="/img/blocks.jpg" width={1400} height={900} />
        <FAQSection />
        <AnimatedCTASection />
        <ContactSection />
        <ParallaxBand src="/img/network.jpg" width={750} height={763} />
      </main>
      <Footer />
      <ParallaxScripts />
      <MotionEffects />
    </div>
  )
}
