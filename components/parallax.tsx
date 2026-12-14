"use client"

import Script from "next/script"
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
}: {
  src: string
  width: number
  height: number
  speed?: number
  position?: string
}) {
  return (
    <div
      className="parallax-container"
      data-parallax="scroll"
      data-bleed="10"
      data-image-src={src}
      data-natural-width={width}
      data-natural-height={height}
      {...(speed !== undefined ? { "data-speed": speed } : {})}
      {...(position ? { "data-position": position } : {})}
    />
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
  }

  useEffect(() => {
    // Clean the fixed mirror elements parallax.js adds to <body> when leaving the page.
    return () => {
      const $ = window.jQuery
      if ($ && $.fn && $.fn.parallax) $('[data-parallax="scroll"]').parallax("destroy")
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
