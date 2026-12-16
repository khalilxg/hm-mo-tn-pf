"use client"

import Script from "next/script"
import type React from "react"
import { useEffect, useRef } from "react"

declare global {
  interface Window {
    jQuery?: any
    $?: any
  }
}

/**
 * Full-width parallax band, powered by the original parallax.js plugin
 * (pixelcog/parallax.js, MIT) — same data attributes as its demo page.
 */
export function ParallaxBand({
  src,
  width,
  height,
  speed,
  position,
  light,
  kicker,
  title,
}: {
  src: string
  width: number
  height: number
  speed?: number
  position?: string
  /** Light image: dark headline on a white scrim */
  light?: boolean
  kicker?: string
  title?: React.ReactNode
}) {
  return (
    <div
      className={`parallax-container${light ? " light" : ""}`}
      data-parallax="scroll"
      data-bleed="10"
      data-image-src={src}
      data-natural-width={width}
      data-natural-height={height}
      {...(speed !== undefined ? { "data-speed": speed } : {})}
      {...(position ? { "data-position": position } : {})}
    >
      {title && (
        <div className="band-copy" data-depth="0.08">
          <div className="wrap">
            {kicker && <p className="kicker">{kicker}</p>}
            <h2>{title}</h2>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Loads jQuery + parallax.js once, then runs the same init/resize logic as the
 * parallax.js demo page. Mount once on the page that has <ParallaxBand>s.
 */
export function ParallaxScripts() {
  const ready = useRef({ jq: false, px: false })

  const init = () => {
    const $ = window.jQuery
    if (!$ || !$.fn || !$.fn.parallax) return
    const isMobile = /(iPod|iPhone|iPad|Android)/.test(navigator.userAgent)
    if (isMobile) {
      $(".parallax-container").height(($(window).height() * 0.5) | 0)
    } else {
      $(window)
        .off("resize.mz")
        .on("resize.mz", () => {
          const h = Math.max($(window).height() * 0.7, 200) | 0
          $(".parallax-container").height(h)
          $(window).trigger("resize.px.parallax")
        })
        .trigger("resize.mz")
    }
    $('[data-parallax="scroll"]').parallax()
    $(window).trigger("resize.px.parallax")
  }

  // parallax.js only measures positions on load/resize. Re-measure whenever the page
  // height changes (web font swap, FAQ answers opening, late images), so the image
  // bands stay aligned with the page while scrolling.
  useEffect(() => {
    let raf = 0
    let lastH = 0
    const refresh = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight
        if (h === lastH) return
        lastH = h
        window.jQuery?.(window).trigger("resize.px.parallax")
      })
    }
    const ro = "ResizeObserver" in window ? new ResizeObserver(refresh) : null
    ro?.observe(document.body)
    document.fonts?.ready.then(refresh)
    const onLoad = () => {
      lastH = 0
      refresh()
    }
    window.addEventListener("load", onLoad)
    document.addEventListener("toggle", refresh, true)
    return () => {
      cancelAnimationFrame(raf)
      ro?.disconnect()
      window.removeEventListener("load", onLoad)
      document.removeEventListener("toggle", refresh, true)
    }
  }, [])

  useEffect(() => {
    // Clean the fixed mirror elements parallax.js adds to <body> when leaving the page.
    return () => {
      const $ = window.jQuery
      if (!$ || !$.fn || !$.fn.parallax) return
      // On phones parallax.js uses static backgrounds and creates no mirror layers:
      // only destroy the bands that really have one (destroying the others threw).
      $('[data-parallax="scroll"]').each(function (this: HTMLElement) {
        try {
          if ($(this).data("px.parallax")) $(this).parallax("destroy")
        } catch {
          /* ignore */
        }
      })
    }
  }, [])

  return (
    <>
      <Script
        src="/vendor/jquery-1.12.4.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          ready.current.jq = true
        }}
      />
      {/* parallax.js needs jQuery; next/script keeps the order of afterInteractive scripts */}
      <Script
        src="/vendor/parallax.min.js"
        strategy="lazyOnload"
        onReady={() => {
          ready.current.px = true
          init()
        }}
      />
    </>
  )
}
