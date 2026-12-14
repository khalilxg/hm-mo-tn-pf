"use client"

import { useEffect } from "react"

/**
 * Page-wide motion: scroll reveal (fade + blur up, staggered), count-up
 * figures, typing sample question, and showing the floating actions once the
 * visitor has scrolled past the hero.
 */
export function MotionEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const countUp = (el: HTMLElement) => {
      const end = Number(el.dataset.count)
      const pre = el.dataset.prefix || ""
      const suf = el.dataset.suffix || ""
      if (reduce || !end) return
      const t0 = performance.now()
      const dur = 1600
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / dur)
        const e = 1 - Math.pow(1 - k, 3)
        el.textContent = pre + Math.round(end * e) + suf
        if (k < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const type = (el: HTMLElement) => {
      const s = el.dataset.text || ""
      if (reduce) {
        el.textContent = s
        return
      }
      let i = 0
      const tick = () => {
        el.textContent = s.slice(0, ++i)
        if (i < s.length) window.setTimeout(tick, 45)
      }
      tick()
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const t = e.target as HTMLElement
          t.classList.add("in")
          io.unobserve(t)
          t.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp)
          t.querySelectorAll<HTMLElement>(".typed").forEach(type)
        }),
      { threshold: 0.15 },
    )
    document.querySelectorAll(".mz .rv, .mz .rv-line").forEach((el) => io.observe(el))

    const onScroll = () => {
      const hero = document.getElementById("hero")
      const float = document.getElementById("float-actions")
      float?.classList.toggle("show", window.scrollY > (hero?.offsetHeight ?? 600) * 0.6)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      io.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return null
}
