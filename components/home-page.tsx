import { Header } from "@/components/header"
import { DisclaimerBanner } from "@/components/disclaimer-banner"
import { HeroSection } from "@/components/hero-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { AnimatedFeaturesSection } from "@/components/animated-features-section"
import { EnterpriseSection } from "@/components/enterprise-section"
import { DisclaimerSection } from "@/components/disclaimer-section"
import { ShopsSection } from "@/components/shops-section"
import { PricingSection } from "@/components/pricing-section"
import { FAQSection } from "@/components/faq-section"
import { AnimatedCTASection } from "@/components/animated-cta-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { DonationThanksBanner } from "@/components/donation-button"
import { ParallaxBand, ParallaxScripts } from "@/components/parallax"
import { MotionEffects } from "@/components/motion-effects"
import { ArchitectureSection } from "@/components/architecture-section"
import { StructuredData } from "@/components/structured-data"
import { dict, dirOf, type Lang } from "@/lib/i18n"

/** The landing page, in Arabic (/), French (/fr) or English (/en). */
export function HomePage({ lang }: { lang: Lang }) {
  const b = dict[lang].bands
  const band = (i: number) => (
    <>
      {b[i].title[0]}
      <em>{b[i].title[1]}</em>
      {b[i].title[2]}
    </>
  )
  return (
    <div className="mz" dir={dirOf(lang)} lang={lang}>
      <StructuredData lang={lang} />
      <DisclaimerBanner lang={lang} />
      <Header lang={lang} />
      <DonationThanksBanner lang={lang} />
      <main>
        <HeroSection lang={lang} />
        <ParallaxBand src="/img/circuit.jpg" width={1400} height={900} position="top" kicker={b[0].kicker} title={band(0)} />
        <HowItWorksSection lang={lang} />
        <AnimatedFeaturesSection lang={lang} />
        <ArchitectureSection lang={lang} />
        <ParallaxBand src="/img/trails.jpg" width={1400} height={1400} speed={0.2} kicker={b[1].kicker} title={band(1)} />
        <EnterpriseSection lang={lang} />
        <ShopsSection lang={lang} />
        <DisclaimerSection lang={lang} />
        <PricingSection lang={lang} />
        <ParallaxBand src="/img/blocks.jpg" width={1400} height={900} light kicker={b[2].kicker} title={band(2)} />
        <FAQSection lang={lang} />
        <AnimatedCTASection lang={lang} />
        <ContactSection lang={lang} />
        <ParallaxBand src={lang === "ar" ? "/img/door-rtl.jpg" : "/img/door-ltr.jpg"} width={1400} height={900} light kicker={b[3].kicker} title={band(3)} />
      </main>
      <Footer lang={lang} />
      <ParallaxScripts />
      <MotionEffects />
    </div>
  )
}
