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

    // Performance: pause looping CSS animations in sections that are off screen
    const pauseIO = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("offscreen", !e.isIntersecting)),
      { rootMargin: "150px 0px" },
    )
    document.querySelectorAll(".mz main > section, .mz .cta-band, .mz .hero").forEach((el) => pauseIO.observe(el))

    const onScroll = () => {
      const hero = document.getElementById("hero")
      const float = document.getElementById("float-actions")
      float?.classList.toggle("show", window.scrollY > (hero?.offsetHeight ?? 600) * 0.6)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      io.disconnect()
      pauseIO.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  // Depth: [data-depth] elements drift against their section, the hero animation
  // sinks and its caption fades, a red bar shows reading progress, feature cards tilt.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const els = Array.from(document.querySelectorAll<HTMLElement>(".mz [data-depth]"))
    const hero = document.getElementById("hero")
    const heroCanvas = hero?.querySelector<HTMLElement>("canvas") ?? null
    const heroCap = hero?.querySelector<HTMLElement>(".caption") ?? null
    const heroSky = hero?.querySelector<SVGElement>(".skyline") ?? null
    const bar = document.getElementById("scroll-progress")
    let ticking = false

    const frame = () => {
      ticking = false
      const vh = window.innerHeight
      const y = window.scrollY
      for (const el of els) {
        const host = el.parentElement
        if (!host) continue
        const r = host.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) continue
        const c = r.top + r.height / 2 - vh / 2
        el.style.transform = `translate3d(0,${(c * parseFloat(el.dataset.depth || "0")).toFixed(1)}px,0)`
      }
      if (hero) {
        const h = hero.offsetHeight
        if (y < h) {
          if (heroCanvas) heroCanvas.style.transform = `translate3d(0,${(y * 0.45).toFixed(1)}px,0) scale(${(1 + (y / h) * 0.08).toFixed(3)})`
          if (heroSky) heroSky.style.transform = `translate3d(0,${(y * 0.18).toFixed(1)}px,0)`
          if (heroCap) {
            heroCap.style.transform = `translate3d(0,${(y * 0.2).toFixed(1)}px,0)`
            heroCap.style.opacity = Math.max(0, 1 - y / (h * 0.6)).toFixed(3)
          }
        }
      }
      if (bar) {
        const max = document.documentElement.scrollHeight - vh
        bar.style.transform = `scaleX(${(max > 0 ? Math.min(1, y / max) : 0).toFixed(4)})`
      }
    }
    const req = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(frame)
      }
    }
    window.addEventListener("scroll", req, { passive: true })
    window.addEventListener("resize", req)
    frame()

    const cleanups: Array<() => void> = []
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>(".mz .card").forEach((card) => {
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect()
          const x = (e.clientX - r.left) / r.width - 0.5
          const yy = (e.clientY - r.top) / r.height - 0.5
          card.classList.add("tilting")
          card.style.transform = `perspective(900px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-yy * 8).toFixed(2)}deg) translateY(-4px)`
        }
        const leave = () => {
          card.classList.remove("tilting")
          card.style.transform = ""
        }
        card.addEventListener("pointermove", move)
        card.addEventListener("pointerleave", leave)
        cleanups.push(() => {
          card.removeEventListener("pointermove", move)
          card.removeEventListener("pointerleave", leave)
        })
      })
    }

    return () => {
      window.removeEventListener("scroll", req)
      window.removeEventListener("resize", req)
      cleanups.forEach((f) => f())
    }
  }, [])

  return <div className="progress" id="scroll-progress" aria-hidden="true" />
}
