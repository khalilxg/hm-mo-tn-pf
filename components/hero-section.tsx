'use client'

import { ParticleTextEffect } from "./particle-text-effect"
import { TunisianSkyline } from "./tunisian-skyline"
import { handleFreeStart, handleFlouciStart } from "./hero-section-action"
import { SUBSCRIPTION_PRICE_MILLIMES } from "@/lib/pricing"
import { arrow, dict, type Lang } from "@/lib/i18n"
import { WORKSPACE_LINK } from "@/lib/bot-config"

// Unchanged logic: same server actions and same amount binding as before.
const subscribeWithAmount = handleFlouciStart.bind(null, SUBSCRIPTION_PRICE_MILLIMES)

const FLAG_RED = "#E70013" // Tunisian flag red

export function HeroSection({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].hero
  return (
    <>
      <div className="hero" id="hero">
        <ParticleTextEffect
          words={t.words}
          trailColor="rgba(231, 0, 19, 0.12)"
          background={FLAG_RED}
          fontFamily='"IBM Plex Sans Arabic", Arial'
          fontSize={150}
        />
        <TunisianSkyline />
        <div className="sheen" aria-hidden="true" />
        <div className="caption">
          <div className="wrap">
            <p>
              <span className="rule" />
              {t.caption}
            </p>
            <a className="by" href="https://legale.morched.tn" target="_blank" rel="noopener noreferrer">
              legale.morched.tn ↗
            </a>
          </div>
        </div>
        <span className="scroll" />
        <span className="edge" />
      </div>

      <section>
        <div className="wrap">
          <div className="intro">
            <h1 className="rv">{t.h1}</h1>
            <div className="rv">
              <p className="lead">{t.lead}</p>
              <div className="actions">
                {/* Existing subscribers see their workspace first */}
                <a href={WORKSPACE_LINK} className="btn btn-primary">
                  {t.login} <span className="arrow">{arrow(lang)}</span>
                </a>
                {/* Paid subscription — single yearly plan (Flouci) */}
                <form action={subscribeWithAmount}>
                  <button type="submit" className="btn btn-ghost">
                    {t.subscribe}
                  </button>
                </form>
                {/* Student test view — free, 10-message trial (SSO) */}
                <form action={handleFreeStart}>
                  <button type="submit" className="btn btn-ghost">
                    {t.trial}
                  </button>
                </form>
              </div>
              <p className="hint">{t.hint}</p>
              <span className="lang">
                <i />
                {t.langNote}
              </span>
            </div>
          </div>
          <div className="figures rv">
            {t.figures.map((f) => (
              <div key={f.label}>
                <b
                  {...(f.count ? { "data-count": f.count } : {})}
                  {...(f.prefix ? { "data-prefix": f.prefix } : {})}
                  {...(f.suffix ? { "data-suffix": f.suffix } : {})}
                >
                  {f.value}
                </b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
