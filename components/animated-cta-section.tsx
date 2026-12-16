"use client"

import { useEffect, useRef, useState } from "react"
import { BackgroundPaths } from "./ui/floating-paths"
import { handleFlouciStart } from "./hero-section-action"
import { SUBSCRIPTION_PRICE_MILLIMES } from "@/lib/pricing"
import { arrow, dict, type Lang } from "@/lib/i18n"

// Unchanged logic: same Flouci action and amount.
const subscribeWithAmount = handleFlouciStart.bind(null, SUBSCRIPTION_PRICE_MILLIMES)

export function AnimatedCTASection({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].cta
  // Floating paths use Math.random() at render, so draw them on the client only (no hydration mismatch),
  // and only while the band is near the screen (96 animated paths are heavy on phones).
  const [mounted, setMounted] = useState(false)
  const bandRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = bandRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setMounted(e.isIntersecting), { rootMargin: "300px 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div className="cta-band" ref={bandRef}>
      <span className="orb glow" data-depth="-0.18" style={{ width: 560, height: 560, top: -120, left: '50%', marginLeft: -280 }} aria-hidden="true" />
      {/* Original floating paths animation (ui/floating-paths.tsx) */}
      <div className="paths">
        {mounted && <BackgroundPaths />}
      </div>
      <div className="wrap rv">
        <h2>{t.title}</h2>
        <p>{t.text}</p>
        <div className="actions">
          <form action={subscribeWithAmount}>
            <button type="submit" className="btn btn-primary">
              {t.subscribe} <span className="arrow">{arrow(lang)}</span>
            </button>
          </form>
          <a href="#contact" className="btn btn-ghost">
            {t.contact}
          </a>
        </div>
        <a className="brand-url" href="https://legale.morched.tn" target="_blank" rel="noopener noreferrer">
          legale.morched.tn ↗
        </a>
      </div>
    </div>
  )
}
