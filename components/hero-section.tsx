'use client'

import { ParticleTextEffect } from "./particle-text-effect"
import { TunisiaMotif } from "./ui/tunisia-motif"
import { handleFreeStart, handleFlouciStart } from "./hero-section-action"
import { SUBSCRIPTION_PRICE_MILLIMES } from "@/lib/pricing"

// Unchanged logic: same server actions and same amount binding as before.
const subscribeWithAmount = handleFlouciStart.bind(null, SUBSCRIPTION_PRICE_MILLIMES)

const FLAG_RED = "#E70013" // Tunisian flag red

export function HeroSection() {
  return (
    <>
      <div className="hero" id="hero">
        <ParticleTextEffect
          words={["مرشد", "قانون", "تونس", "قانون"]}
          trailColor="rgba(231, 0, 19, 0.12)"
          background={FLAG_RED}
          fontFamily='"IBM Plex Sans Arabic", Arial'
          fontSize={150}
        />
        {/* Flag emblem (crescent and star) behind the lettering */}
        <TunisiaMotif className="emblem" opacity={0.1} />
        <div className="sheen" aria-hidden="true" />
        <div className="caption">
          <div className="wrap">
            <p>
              <span className="rule" />
              مرشد — رفيقك الذكي لفهم القانون التونسي ومراجعته، للطلبة والباحثين والمؤسسات.
            </p>
            <a className="by" href="https://web.aibc.tn" target="_blank" rel="noopener noreferrer">
              web.aibc.tn ↗
            </a>
          </div>
        </div>
        <span className="scroll" />
        <span className="edge" />
      </div>

      <section>
        <div className="wrap">
          <div className="intro">
            <h1 className="rv">المعرفة القانونية التونسية، في متناولكم خلال ثوانٍ.</h1>
            <div className="rv">
              <p className="lead">
                مرشد منصة مساعد قانوني ذكي تتيح الوصول إلى أكثر من 5000 وثيقة قانونية تونسية، وتقدّم شروحًا منظمة مع
                مصادرها، لتسهيل المراجعة والبحث والتحضير للامتحانات.
              </p>
              <div className="actions">
                {/* Existing subscribers see their workspace first */}
                <a href="https://loi.morched.tn/workspace/loi" className="btn btn-primary">
                  الدخول إلى منصتك <span className="arrow">←</span>
                </a>
                {/* Paid subscription — single yearly plan (Flouci) */}
                <form action={subscribeWithAmount}>
                  <button type="submit" className="btn btn-ghost">
                    اشترك — 94 دينار / سنة
                  </button>
                </form>
                {/* Student test view — free, 10-message trial (SSO) */}
                <form action={handleFreeStart}>
                  <button type="submit" className="btn btn-ghost">
                    تجربة 10 رسائل مجانًا
                  </button>
                </form>
              </div>
              <p className="hint">تجربة الطلبة: 10 رسائل فقط · المشتركون: رسائل غير محدودة طوال السنة</p>
              <span className="lang">
                <i />
                مرشد قانون بالعربية فقط · المالية وبقية المساحات بالحروف اللاتينية.
              </span>
            </div>
          </div>
          <div className="figures rv">
            <div>
              <b data-count="5000" data-prefix="+">+5000</b>
              <span>وثيقة قانونية تونسية</span>
            </div>
            <div>
              <b data-count="94">94</b>
              <span>دينار سنويًا، رسائل غير محدودة</span>
            </div>
            <div>
              <b data-count="100" data-suffix="%">100%</b>
              <span>علامة بيضاء للمؤسسات</span>
            </div>
            <div>
              <b>24/7</b>
              <span>متاح على كل الأجهزة</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
