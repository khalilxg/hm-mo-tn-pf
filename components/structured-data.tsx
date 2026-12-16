/**
 * Schema.org structured data (JSON-LD) for the home pages.
 * - "/" carries the WebSite node (Google reads the preferred site name only from the root).
 * - Every language page describes itself (WebPage), the app with its offers, and its FAQ.
 */
import { faqs as arFaqs } from "./faq-section"
import { dict, homePath, SITE, type Lang } from "@/lib/i18n"

const INLANG: Record<Lang, string> = { ar: "ar", fr: "fr", en: "en" }

const APP_DESCRIPTION: Record<Lang, string> = {
  ar: "مساعد قانوني ذكي يساعد على فهم القانون التونسي ومراجعته، بالاعتماد على أكثر من 5000 وثيقة قانونية تونسية.",
  fr: "Assistant juridique IA pour comprendre et réviser le droit tunisien, à partir de plus de 5 000 textes juridiques tunisiens.",
  en: "AI legal assistant for understanding and studying Tunisian law, built on more than 5,000 Tunisian legal texts.",
}

const OFFERS: Record<Lang, [string, string]> = {
  ar: ["تجربة الطلبة (10 رسائل)", "الاشتراك السنوي — رسائل غير محدودة"],
  fr: ["Essai étudiant (10 messages)", "Abonnement annuel — messages illimités"],
  en: ["Student trial (10 messages)", "Yearly plan — unlimited messages"],
}

function graph(lang: Lang) {
  const url = `${SITE}${homePath(lang) === "/" ? "/" : homePath(lang)}`
  const t = dict[lang]
  const faqItems = lang === "ar" ? arFaqs : t.faq.items

  const nodes: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "مرشد القانوني التونسي",
      alternateName: "Morched",
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png`, width: 512, height: 512 },
      image: `${SITE}/og-image.jpg`,
      email: "contact@aibc.tn",
      sameAs: ["https://www.facebook.com/legale.morched.tn/"],
      parentOrganization: { "@id": "https://web.aibc.tn/#organization" },
    },
    {
      "@type": "Organization",
      "@id": "https://web.aibc.tn/#organization",
      name: "AIBC SARL",
      url: "https://web.aibc.tn",
      email: "contact@aibc.tn",
      sameAs: ["https://www.linkedin.com/company/aibcflow/"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Pépinière de l'ISTC",
        addressLocality: "Borj Cedria",
        postalCode: "8020",
        addressCountry: "TN",
      },
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: t.meta.title,
      description: t.meta.description,
      inLanguage: INLANG[lang],
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#app` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}${t.meta.ogImage}`, width: 1200, height: 630 },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE}/#app`,
      name: lang === "ar" ? "مرشد" : "Morched",
      alternateName: lang === "ar" ? "Morched" : "مرشد",
      url: `${SITE}/`,
      description: APP_DESCRIPTION[lang],
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: ["ar", "fr", "en"],
      image: `${SITE}${t.meta.ogImage}`,
      publisher: { "@id": "https://web.aibc.tn/#organization" },
      offers: [
        { "@type": "Offer", name: OFFERS[lang][0], price: "0", priceCurrency: "TND", url: `${url}#pricing` },
        { "@type": "Offer", name: OFFERS[lang][1], price: "94", priceCurrency: "TND", url: `${url}#pricing` },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: INLANG[lang],
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ]

  if (lang === "ar") {
    nodes.unshift({
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "مرشد",
      alternateName: ["مرشد القانوني التونسي", "Morched", "legale.morched.tn"],
      inLanguage: ["ar", "fr", "en"],
      publisher: { "@id": `${SITE}/#organization` },
    })
  }

  return { "@context": "https://schema.org", "@graph": nodes }
}

export function StructuredData({ lang = "ar" }: { lang?: Lang }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph(lang)).replace(/</g, "\\u003c") }}
    />
  )
}
