"use client"

import { useEffect, useState } from "react"
import { BackgroundPaths } from "./ui/floating-paths"
import { handleFlouciStart } from "./hero-section-action"
import { SUBSCRIPTION_PRICE_MILLIMES } from "@/lib/pricing"

// Unchanged logic: same Flouci action and amount.
const subscribeWithAmount = handleFlouciStart.bind(null, SUBSCRIPTION_PRICE_MILLIMES)

export function AnimatedCTASection() {
  // Floating paths use Math.random() at render, so draw them on the client only (no hydration mismatch)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return (
    <div className="cta-band">
      <span className="orb glow" data-depth="-0.18" style={{ width: 560, height: 560, top: -120, left: '50%', marginLeft: -280 }} aria-hidden="true" />
      {/* Original floating paths animation (ui/floating-paths.tsx) */}
      <div className="paths">
        {mounted && <BackgroundPaths />}
      </div>
      <div className="wrap rv">
        <h2>هل أنت مستعد للبدء برحلتك القانونية؟</h2>
        <p>ابدأ في فهم المفاهيم القانونية ومراجعة دروسك بمساعدة مرشد.</p>
        <div className="actions">
          <form action={subscribeWithAmount}>
            <button type="submit" className="btn btn-primary">
              اشترك الآن — 94 دينارًا سنويًا <span className="arrow">←</span>
            </button>
          </form>
          <a href="#contact" className="btn btn-ghost">
            اتصل بنا
          </a>
        </div>
        <a className="brand-url" href="https://legale.morched.tn" target="_blank" rel="noopener noreferrer">
          legale.morched.tn ↗
        </a>
      </div>
    </div>
  )
}
