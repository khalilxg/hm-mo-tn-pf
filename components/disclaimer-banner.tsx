"use client"

import { AlertTriangle } from "lucide-react"
import { dict, dirOf, type Lang } from "@/lib/i18n"

const JORT_URL = "https://www.iort.gov.tn" // المطبعة الرسمية للجمهورية التونسية — الرائد الرسمي

export function DisclaimerBanner({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].banner
  return (
    <div
      id="disclaimer-bar"
      dir={dirOf(lang)}
      className="w-full bg-yellow-400 border-b border-yellow-500"
      style={{ position: "relative", zIndex: 6 }}
    >
      <div className="container mx-auto px-4 py-2.5 flex items-center justify-center gap-2 text-center flex-wrap">
        <AlertTriangle className="w-4 h-4 text-neutral-900 shrink-0" />
        <p className="text-[12px] md:text-sm text-neutral-900 leading-snug" style={{ margin: 0 }}>
          {t.lead}
          {t.rest}{" "}
          <a
            href={JORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-neutral-950 underline underline-offset-2 decoration-neutral-900/40 hover:decoration-neutral-900"
          >
            {t.jort}
          </a>
          .{" "}
          <a href="#disclaimer" className="underline underline-offset-2 hover:text-black transition-colors whitespace-nowrap">
            {t.details}
          </a>
        </p>
      </div>
    </div>
  )
}
