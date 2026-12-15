"use client"

import { AlertTriangle } from "lucide-react"

const JORT_URL = "https://www.iort.gov.tn" // المطبعة الرسمية للجمهورية التونسية — الرائد الرسمي

export function DisclaimerBanner() {
  return (
    <div
      id="disclaimer-bar"
      dir="rtl"
      className="w-full bg-yellow-400 border-b border-yellow-500"
      style={{ position: "relative", zIndex: 6 }}
    >
      <div className="container mx-auto px-4 py-2.5 flex items-center justify-center gap-2 text-center flex-wrap">
        <AlertTriangle className="w-4 h-4 text-neutral-900 shrink-0" />
        <p className="text-[12px] md:text-sm text-neutral-900 leading-snug" style={{ margin: 0 }}>
          مرشد أداة تعليمية بالذكاء الاصطناعي وليست بديلاً عن استشارة محامٍ مختص — المرجع الرسمي الوحيد هو
          <a
            href={JORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-neutral-950 underline underline-offset-2 decoration-neutral-900/40 hover:decoration-neutral-900"
          >
            {" "}
            الرائد الرسمي للجمهورية التونسية
          </a>
          .{" "}
          <a href="#disclaimer" className="underline underline-offset-2 hover:text-black transition-colors whitespace-nowrap">
            التفاصيل
          </a>
        </p>
      </div>
    </div>
  )
}
