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
import { StructuredData } from "@/components/structured-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <div className="mz" dir="rtl">
      <StructuredData />
      <DisclaimerBanner />
      <Header />
      <DonationThanksBanner />
      <main>
        <HeroSection />
        <ParallaxBand
          src="/img/circuit.jpg" width={1400} height={900} position="top"
          kicker="مرشد القانوني التونسي"
          title={<>القانون التونسي، <em>أوضح</em> وأقرب إليك.</>}
        />
        <HowItWorksSection />
        <AnimatedFeaturesSection />
        <ParallaxBand
          src="/img/trails.jpg" width={1400} height={1400} speed={0.2}
          kicker="ذكاء اصطناعي مخصص"
          title={<>إجابات منظمة، <em>مسنودة بالمراجع</em> التونسية.</>}
        />
        <EnterpriseSection />
        <DisclaimerSection />
        <PricingSection />
        <ParallaxBand
          src="/img/blocks.jpg" width={1400} height={900} light
          kicker="الاشتراك السنوي"
          title={<>94 دينار في السنة. <em>رسائل غير محدودة.</em></>}
        />
        <FAQSection />
        <AnimatedCTASection />
        <ContactSection />
        <ParallaxBand
          src="/img/network.jpg" width={750} height={763}
          kicker="من تطوير AIBC"
          title={<>حلول برمجية وسحابية، <em>صُنعت في تونس.</em></>}
        />
      </main>
      <Footer />
      <ParallaxScripts />
      <MotionEffects />
    </div>
  )
}
