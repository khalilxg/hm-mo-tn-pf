"use client"

import { useEffect, useRef, useState } from "react"

const NAV = [
  { href: "#how-it-works", label: "كيف يعمل" },
  { href: "#features", label: "المميزات" },
  { href: "#enterprise", label: "المؤسسات" },
  { href: "#pricing", label: "الأسعار" },
  { href: "#faq", label: "الأسئلة" },
  { href: "#contact", label: "اتصل بنا" },
]

export function Header() {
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
        <a className="logo" href="#">
          <img src="/img/logo.png" alt="" />
          مرشد
        </a>
        <nav>
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="cta" href="https://loi.morched.tn/workspace/loi">
          الدخول إلى منصتك
        </a>
      </div>
    </header>
  )
}
