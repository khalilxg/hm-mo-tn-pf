"use client"

import { handleFlouciStart, handleFreeStart } from "./hero-section-action"
import { SUBSCRIPTION_PRICE_MILLIMES, SUBSCRIPTION_PRICE_TND } from "@/lib/pricing"
import { arrow, dict, type Lang } from "@/lib/i18n"

// Unchanged logic: Flouci payment with the 94 DT amount bound in.
const subscribeWithAmount = handleFlouciStart.bind(null, SUBSCRIPTION_PRICE_MILLIMES)

const mailto = (subject: string) => `mailto:contact@aibc.tn?subject=${encodeURIComponent(subject)}`
const REFUND_SUBJECT: Record<Lang, string> = { ar: "طلب استرجاع المبلغ", fr: "Demande de remboursement", en: "Refund request" }
const ENTERPRISE_SUBJECT: Record<Lang, string> = { ar: "طلب نسخة مؤسسية", fr: "Demande d'instance Entreprise", en: "Enterprise instance request" }

export function PricingSection({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].pricing
  return (
    <section>
      <div className="wrap">
        <p className="manifesto rv" id="pricing">
          {t.manifesto[0]}
          <b>{t.manifesto[1]}</b>
          {t.manifesto[2]}
        </p>

        <div className="plans rv">
          {/* Free trial — handleFreeStart (SSO, 10 messages) */}
          <div className="plan">
            <span className="tag">{t.free.tag}</span>
            <h3>{t.free.name}</h3>
            <div className="price">{t.free.price}</div>
            <p className="vat">{t.free.vat}</p>
            <ul>
              {t.free.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <form action={handleFreeStart} className="plan-form">
              <button type="submit" className="btn btn-ghost">
                {t.free.cta}
              </button>
            </form>
          </div>

          {/* Yearly plan — handleFlouciStart(94000) */}
          <div className="plan main">
            <span className="tag">{t.year.tag}</span>
            <h3>{t.year.name}</h3>
            <div className="price">
              {SUBSCRIPTION_PRICE_TND} <small>{t.year.per}</small>
            </div>
            <p className="vat">{t.year.vat}</p>
            <ul>
              {t.year.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <form action={subscribeWithAmount} className="plan-form">
              <button type="submit" className="btn btn-primary">
                {t.year.cta} <span className="arrow">{arrow(lang)}</span>
              </button>
            </form>
          </div>

          {/* Enterprise — contact by email only */}
          <div className="plan">
            <span className="tag">{t.ent.tag}</span>
            <h3>{t.ent.name}</h3>
            <div className="price" style={{ fontSize: 34 }}>
              {t.ent.price}
            </div>
            <p className="vat">{t.ent.vat}</p>
            <ul>
              {t.ent.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <a href={mailto(ENTERPRISE_SUBJECT[lang])} className="btn btn-ghost">
              {t.ent.cta}
            </a>
          </div>
        </div>

        <div className="pay rv">
          <div>
            <h3>{t.payTitle}</h3>
            <p>{t.payText}</p>
            <p>
              {t.refund[0]}
              <span className="ltr">contact@aibc.tn</span>
              {t.refund[1]}
              <a href="/cgv">{t.cgv}</a>
              {t.refund[2]}
            </p>
          </div>
          <div className="actions">
            <a href={mailto(REFUND_SUBJECT[lang])} className="btn btn-ghost">
              {t.refundBtn}
            </a>
          </div>
        </div>
        <p className="note">{t.note}</p>
      </div>

      {/* Floating "buy" button — same server action as before (bottom-left on desktop, bottom bar on mobile) */}
      <div className="float" id="float-actions">
        <form action={subscribeWithAmount}>
          <button type="submit" className="fab buy" aria-label={t.buyAria}>
            <span data-suffix={lang === "ar" ? " — 94 د.ت / سنة" : lang === "fr" ? " — 94 DT / an" : " — 94 TND / year"}>{t.buy}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 7h12l-1 13H7L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
          </button>
        </form>
      </div>
    </section>
  )
}
