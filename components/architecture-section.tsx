"use client"

import { useEffect, useRef, useState } from "react"
import { dict, type Lang } from "@/lib/i18n"

/**
 * "Why Morched" + the architecture behind Morched Kanoun:
 * a tilted 3D stack of six layers (chat → AI → meaning network → Morched database →
 * document processing → legal library) that the visitor travels through while scrolling.
 */

function PlaneArt({ i, lang }: { i: number; lang: Lang }) {
  const p = dict[lang].arch.plane
  switch (i) {
    case 0: // chat
      return (
        <div className="art chat">
          <span className="bubble me" dir="rtl" lang="ar">{p.question}</span>
          <span className="bubble bot">
            <i />
            <i />
            <i />
          </span>
        </div>
      )
    case 1: // AI model
      return (
        <div className="art ai">
          <span className="core" />
          <span className="lines">
            <i />
            <i />
            <i />
          </span>
          <small>{p.writing}</small>
        </div>
      )
    case 2: // meaning network
      return (
        <div className="art nn">
          <svg viewBox="0 0 200 110" aria-hidden="true">
            {[0, 1, 2].map((c) =>
              [0, 1, 2, 3].map((r) => {
                const x = 30 + c * 70
                const y = 15 + r * 27
                return (
                  <g key={`${c}-${r}`}>
                    {c < 2 &&
                      [0, 1, 2, 3].map((r2) => (
                        <line key={r2} x1={x} y1={y} x2={x + 70} y2={15 + r2 * 27} className={(r + r2 + c) % 3 === 0 ? "hot" : ""} />
                      ))}
                    <circle cx={x} cy={y} r="5" className={(r + c) % 2 === 0 ? "hot" : ""} />
                  </g>
                )
              }),
            )}
          </svg>
          <small>{p.vectors}</small>
        </div>
      )
    case 3: // vector database
      return (
        <div className="art db">
          <div className="grid">
            {Array.from({ length: 40 }).map((_, k) => (
              <i key={k} className={[5, 6, 13, 14, 15, 22].includes(k) ? "hit" : ""} />
            ))}
          </div>
          <small>{p.nearest}</small>
        </div>
      )
    case 4: // processing
      return (
        <div className="art proc">
          <span className="doc">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="arrow">{lang === "ar" ? "←" : "→"}</span>
          <span className="chunks">
            <i />
            <i />
            <i />
            <i />
          </span>
          <small>{p.split}</small>
        </div>
      )
    default: // library
      return (
        <div className="art lib">
          {p.docs.map((d) => (
            <span key={d} className="pdf">
              <b>PDF</b>
              <span>{d}</span>
            </span>
          ))}
        </div>
      )
  }
}

export function ArchitectureSection({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].arch
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)

  // Which layer is being read: the step closest to the middle of the screen.
  useEffect(() => {
    const steps = Array.from(rootRef.current?.querySelectorAll<HTMLElement>(".layer-step") ?? [])
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        })
      },
      // on phones the stack is pinned at the top: read the step in the visible area below it
      { rootMargin: window.innerWidth < 900 ? "-62% 0px -28% 0px" : "-45% 0px -45% 0px" },
    )
    steps.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // The stack opens up (layers move apart) as the visitor goes deeper.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stackRef.current?.style.setProperty("--gap", "70px")
      return
    }
    let raf = 0
    const frame = () => {
      raf = 0
      const el = rootRef.current
      const stack = stackRef.current
      if (!el || !stack) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / (r.height - vh * 0.4)))
      const small = window.innerWidth < 900
      const [minGap, extra] = small ? [16, 22] : [26, 62]
      stack.style.setProperty("--gap", `${(minGap + Math.min(1, p * 1.8) * extra).toFixed(1)}px`)
      stack.style.setProperty("--spin", `${(-38 - p * 8).toFixed(2)}deg`)
    }
    const req = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    frame()
    window.addEventListener("scroll", req, { passive: true })
    window.addEventListener("resize", req)
    return () => {
      window.removeEventListener("scroll", req)
      window.removeEventListener("resize", req)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* Why Morched */}
      <section className="why" id="why-morched">
        <span className="orb ring" data-depth="-0.12" style={{ width: 460, height: 460, top: -120, insetInlineEnd: -160 }} aria-hidden="true" />
        <div className="wrap">
          <div className="why-head rv">
            <p className="kicker-line">{t.kicker}</p>
            <h2>{t.title}</h2>
            <p className="lead">{t.lead}</p>
          </div>
          <div className="why-cards">
            <div className="why-card problem rv">
              <h3>{t.problemTitle}</h3>
              <p>{t.problemText}</p>
            </div>
            <div className="why-card solution rv" style={{ ["--d" as string]: "0.12s" }}>
              <h3>{t.solutionTitle}</h3>
              <p>{t.solutionText}</p>
            </div>
          </div>
          <p className="key-line rv">{t.keyLine}</p>
          <div className="compare rv">
            <table>
              <thead>
                <tr>
                  {t.compareHead.map((h, k) => (
                    <th key={k} className={k === 2 ? "us" : ""}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.compare.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row">{row[0]}</th>
                    <td data-l={t.compareHead[1]}>{row[1]}</td>
                    <td data-l={t.compareHead[2]} className="us">
                      {row[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Architecture: travel through the layers */}
      <section className="arch dark" id="architecture">
        <div className="wrap">
          <div className="head rv">
            <h2>{t.layersTitle}</h2>
            <p>
              {t.flow}
              <br />
              <small className="hint">{t.layersHint} ↓</small>
            </p>
          </div>
          <div className="arch-grid" ref={rootRef}>
            <div className="stage" aria-hidden="true">
              <div className="stack" ref={stackRef} data-active={active}>
                {t.layers.map((l, i) => (
                  <div
                    key={l.name}
                    className={`plane p${i}${i === active ? " on" : ""}${i < active ? " past" : ""}`}
                    style={{ ["--z" as string]: 5 - i }}
                  >
                    <span className="plane-tag">
                      {t.layerWord} {i + 1} · {l.tag}
                    </span>
                    <PlaneArt i={i} lang={lang} />
                    <span className="pulse" />
                  </div>
                ))}
                <span className="beam" />
              </div>
              <small className="illus">{t.illustration}</small>
            </div>
            <ol className="layer-steps">
              {t.layers.map((l, i) => (
                <li key={l.name} className={`layer-step${i === active ? " on" : ""}`} data-i={i}>
                  <span className="n">
                    {t.layerWord} {i + 1}/6 · {l.tag}
                  </span>
                  <h3>{l.name}</h3>
                  <p>{l.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
