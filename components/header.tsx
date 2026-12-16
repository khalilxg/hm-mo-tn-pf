"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { dict, homePath, LANGS, type Lang } from "@/lib/i18n"

const LANG_LABEL: Record<Lang, string> = { ar: "ع", fr: "FR", en: "EN" }

export function Header({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].nav
  const NAV = [
    { href: "#how-it-works", label: t.how },
    { href: "#features", label: t.features },
    { href: "#enterprise", label: t.enterprise },
    { href: "#pricing", label: t.pricing },
    { href: "#faq", label: t.faq },
    { href: "#contact", label: t.contact },
  ]
  const headerRef = useRef<HTMLElement>(null)
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const bar = document.getElementById("disclaimer-bar")
      const hero = document.getElementById("hero")
      setOffset(Math.max(0, (bar?.offsetHeight ?? 0) - y))
      setSolid(y > (hero?.offsetHeight ?? 600) - 80)
      // Same behaviour as before: hide when scrolling down, show when scrolling up
      setHidden(y > lastY && y > 120)
      lastY = y
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // Kept for any section that still reads --header-space
  useEffect(() => {
    const update = () => {
      if (headerRef.current)
        document.documentElement.style.setProperty("--header-space", `${headerRef.current.offsetHeight}px`)
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  return (
    <header
      ref={headerRef}
      className={`top${solid ? " solid" : ""}${hidden ? " hide" : ""}`}
      style={{ top: offset }}
    >
      <div className="wrap">
        <a className="logo" href={homePath(lang)}>
          <img src="/img/logo.png" alt="" />
          {lang === "ar" ? "مرشد" : "Morched"}
        </a>
        <nav aria-label={lang === "ar" ? "التنقل الرئيسي" : lang === "fr" ? "Navigation principale" : "Main navigation"}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="top-end">
          <div className="langs" role="navigation" aria-label="Language">
            {LANGS.map((l) => (
              <Link
                key={l}
                href={homePath(l)}
                hrefLang={l}
                lang={l}
                className={l === lang ? "on" : ""}
                aria-current={l === lang ? "page" : undefined}
                title={dict[l].langName}
              >
                {LANG_LABEL[l]}
              </Link>
            ))}
          </div>
          <a className="cta" href="https://loi.morched.tn/workspace/loi">
            {t.login}
          </a>
        </div>
      </div>
    </header>
  )
}
