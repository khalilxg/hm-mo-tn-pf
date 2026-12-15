"use client"

import type React from "react"
import { useEffect, useState } from "react"

/** Animated gradient blobs (same keyframes/variables as ui/animated-gradient-with-svg).
 *  Random positions are picked on the client only, so server and client HTML match. */
function Blobs({ colors }: { colors: string[] }) {
  const [blobs, setBlobs] = useState<React.CSSProperties[]>(() =>
    colors.map((c, i) => ({ background: c, top: `${i * 25}%`, left: `${i * 25}%` }) as React.CSSProperties),
  )
  useEffect(() => {
    const r = () => (Math.random() - 0.5).toFixed(2)
    setBlobs(
      colors.map(
        (c) =>
          ({
            background: c,
            top: `${Math.random() * 50}%`,
            left: `${Math.random() * 50}%`,
            "--tx-1": r(), "--ty-1": r(), "--tx-2": r(), "--ty-2": r(),
            "--tx-3": r(), "--ty-3": r(), "--tx-4": r(), "--ty-4": r(),
          }) as React.CSSProperties,
      ),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="g" aria-hidden="true">
      {blobs.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  )
}

function Card({
  className = "",
  colors,
  delay,
  children,
}: {
  className?: string
  colors: string[]
  delay: number
  children: React.ReactNode
}) {
  return (
    <div className={`card rv ${className}`} style={{ ["--d" as string]: `${delay}s` }}>
      <Blobs colors={colors} />
      {children}
    </div>
  )
}

export function AnimatedFeaturesSection() {
  return (
    <section className="dark">
      <span className="orb glow" data-depth="-0.18" style={{ width: 640, height: 640, top: -160, right: -220 }} aria-hidden="true" />
      <span className="orb ring" data-depth="-0.12" style={{ width: 300, height: 300, bottom: -80, left: '6%', borderColor: 'rgba(255,255,255,.08)' }} aria-hidden="true" />
      <div className="wrap">
        <div className="head rv" id="features">
          <h2>لماذا مرشد؟ أكثر من مجرد تطبيق مراسلة.</h2>
          <p>أداة مصممة للبحث والفهم في سياق القانون التونسي تحديدًا، على قاعدة مراجع تُحدَّث دوريًا.</p>
        </div>
        <div className="bento">
          <Card className="c-big" colors={["#cc0000", "#7f1d1d"]} delay={0.1}>
            <small>مرشد القانوني التونسي</small>
            <div>
              <h3>قاعدة بيانات القانون الوطنية</h3>
              <b>مراجع قانونية تونسية</b>
              <p>مكتبة متخصصة تساعدك على الرجوع إلى النصوص والمراجع القانونية التونسية. تُحدَّث قاعدة البيانات دوريًا.</p>
            </div>
          </Card>
          <Card className="c-wide" colors={["#262626", "#3f0d0d"]} delay={0.2}>
            <div className="vs">
              مرشد <span className="ltr">vs ChatGPT</span>
            </div>
            <p style={{ color: "#fff", margin: 0, fontSize: 17 }}>
              <span className="ltr">ChatGPT</span> يعطي إجابات قانونية عامة، بينما مرشد مصمم لمساعدتك على البحث والفهم في
              سياق القانون التونسي.
            </p>
            <div className="tags">
              <span>مخصص للسياق القانوني التونسي</span>
              <span>أداة تعليمية، ليست استشارة قانونية</span>
            </div>
          </Card>
          <Card colors={["#450a0a", "#991b1b"]} delay={0.3}>
            <small>مرشد</small>
            <div>
              <h3>الرد السريع</h3>
              <b>فوريًا</b>
            </div>
          </Card>
          <Card colors={["#171717", "#404040"]} delay={0.4}>
            <small>مرشد</small>
            <div>
              <h3>الدقة</h3>
              <b>عالية</b>
            </div>
          </Card>
          <Card className="c-full" colors={["#7f1d1d", "#cc0000"]} delay={0.5}>
            <div>
              <b style={{ fontSize: 22 }}>المطبوعات ومراجع القانون التونسي</b>
              <p>تُحدَّث قاعدة المعلومات دوريًا؛ تحقّق من الرائد الرسمي عند الحاجة إلى آخر تعديل.</p>
            </div>
            <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#fff" strokeWidth="1.4" aria-hidden="true">
              <path d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0Zm14 0-3 7a4 4 0 0 0 6 0ZM8 21h8" />
            </svg>
          </Card>
        </div>
      </div>
    </section>
  )
}
