import type { Metadata } from "next"
import { dict, homePath, type Lang } from "@/lib/i18n"

/** hreflang alternates shared by the three home pages. */
export const languageAlternates = {
  "ar-TN": "/",
  "fr-TN": "/fr",
  en: "/en",
  "x-default": "/",
}

/** Per-language metadata for a home page (title, description, canonical, hreflang, Open Graph). */
export function homeMetadata(lang: Lang): Metadata {
  const m = dict[lang].meta
  const image = { url: m.ogImage, width: 1200, height: 630, alt: m.ogAlt, type: "image/jpeg" }
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: homePath(lang), languages: languageAlternates },
    openGraph: {
      type: "website",
      url: homePath(lang),
      siteName: lang === "ar" ? "مرشد" : "Morched",
      locale: m.locale,
      alternateLocale: (["ar_TN", "fr_TN", "en_US"] as const).filter((l) => l !== m.locale),
      title: m.title,
      description: m.ogDescription,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.ogDescription, images: [m.ogImage] },
  }
}
