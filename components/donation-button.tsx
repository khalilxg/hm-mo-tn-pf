"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { usePathname } from "next/navigation"
import { handleDonationStart } from "./hero-section-action"
import { dict, dirOf, langFromPath, type Lang } from "@/lib/i18n"

/**
 * Floating "Donate / support us" button.
 *
 * Unchanged logic: the donor types a digit-only amount (in TND), clicks
 * "تبرع الآن", and is redirected to Flouci via handleDonationStart (amount
 * in millimes). Flouci then redirects to /api/flouci/verify-donation, which
 * sends the donor back to /?donation=… (see DonationThanksBanner below).
 */
const MIN_AMOUNT = 1
const DEFAULT_AMOUNT = 100
const PRESETS = [20, 50, 100, 250]

const Heart = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.1 1.7-1.9 3.2-3.1 5.3-3.1 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" />
  </svg>
)

export function DonationButton() {
  const lang = langFromPath(usePathname())
  const t = dict[lang].donate
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState(String(DEFAULT_AMOUNT))
  const [slot, setSlot] = useState<HTMLElement | null>(null)

  const numericAmount = Math.max(MIN_AMOUNT, Number(amount) || 0)
  const donateAction = handleDonationStart.bind(null, String(numericAmount * 1000)) // TND → millimes

  // On the homepage the button joins the floating action group (next to "شراء");
  // on other pages it floats on its own.
  useEffect(() => {
    setSlot(document.getElementById("float-actions"))
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const fab = (
    <button type="button" onClick={() => setOpen(true)} aria-label={t.aria} className="fab don">
      <span>{t.fab}</span>
      <Heart />
    </button>
  )

  return (
    <div className="mz mz-portal">
      {slot ? createPortal(fab, slot) : <div className="float show">{fab}</div>}

      {open && (
        <div className="modal" dir={dirOf(lang)} onClick={() => setOpen(false)}>
          <div className="dlg" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={t.title}>
            <button type="button" className="x" onClick={() => setOpen(false)} aria-label={t.close}>
              ×
            </button>
            <Heart className="heart" />
            <h3>{t.title}</h3>
            <p>{t.text}</p>

            <form action={donateAction}>
              <label htmlFor="donation-amount" style={{ marginTop: 18 }}>
                {t.amount}
              </label>
              <div className="amt">
                <input
                  id="donation-amount"
                  name="amountDisplay"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ""))}
                />
                <span>{t.currency}</span>
              </div>
              <div className="chips">
                {PRESETS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={String(v) === amount ? "on" : ""}
                    onClick={() => setAmount(String(v))}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <button type="submit" disabled={numericAmount < MIN_AMOUNT} className="btn btn-primary">
                {t.cta}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Reads `?donation=success|failed|cancelled|error` set by
 * /api/flouci/verify-donation (and `?flouci=…` set by /api/flouci/verify on
 * failure) and shows a short message. Mount once near the top of the page.
 */
export function DonationThanksBanner({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].donate
  const [status, setStatus] = useState<{ kind: "donation" | "flouci"; value: string } | null>(null)

  useEffect(() => {
    // The server redirects Flouci returns to "/?flouci=…" or "/?donation=…" (Arabic home).
    // Visitors who were browsing in French or English are moved to the same message on /fr or /en.
    const hasStatus = /[?&](donation|flouci)=/.test(window.location.search)
    let pref: string | null = null
    try {
      pref = localStorage.getItem("mz-lang")
      if (!hasStatus) localStorage.setItem("mz-lang", lang)
    } catch {}
    if (hasStatus && lang === "ar" && (pref === "fr" || pref === "en")) {
      window.location.replace(`/${pref}${window.location.search}`)
      return
    }

    const params = new URLSearchParams(window.location.search)
    const donation = params.get("donation")
    const flouci = params.get("flouci")
    if (donation || flouci) {
      setStatus(donation ? { kind: "donation", value: donation } : { kind: "flouci", value: flouci! })
      params.delete("donation")
      params.delete("flouci")
      const newQuery = params.toString()
      const newUrl = window.location.pathname + (newQuery ? `?${newQuery}` : "")
      window.history.replaceState({}, "", newUrl)
      const timer = setTimeout(() => setStatus(null), 7000)
      return () => clearTimeout(timer)
    }
  }, [])

  if (!status) return null

  const text =
    status.kind === "donation" ? (status.value === "success" ? t.thanks : t.failed) : t.payFailed

  return (
    <div className="toast" role="status" dir={dirOf(lang)}>
      {text}
    </div>
  )
}
