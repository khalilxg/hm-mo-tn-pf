/**
 * Schema.org structured data for the home page (JSON-LD).
 * Tells Google the preferred site name, the logo, the publisher (AIBC SARL),
 * the official social profiles, and the plans.
 */
import { faqs } from "./faq-section"

const SITE = "https://legale.morched.tn"

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "مرشد",
      alternateName: ["مرشد القانوني التونسي", "Morched", "legale.morched.tn"],
      inLanguage: "ar",
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "مرشد القانوني التونسي",
      alternateName: "Morched",
      url: `${SITE}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/icon-512.png`,
        width: 512,
        height: 512,
      },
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
      "@type": "WebApplication",
      "@id": `${SITE}/#app`,
      name: "مرشد",
      alternateName: "Morched",
      url: `${SITE}/`,
      description:
        "مساعد قانوني ذكي يساعد على فهم القانون التونسي ومراجعته، بالاعتماد على أكثر من 5000 وثيقة قانونية تونسية.",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: "ar",
      image: `${SITE}/og-image.jpg`,
      publisher: { "@id": "https://web.aibc.tn/#organization" },
      offers: [
        { "@type": "Offer", name: "تجربة الطلبة (10 رسائل)", price: "0", priceCurrency: "TND", url: `${SITE}/#pricing` },
        { "@type": "Offer", name: "الاشتراك السنوي — رسائل غير محدودة", price: "94", priceCurrency: "TND", url: `${SITE}/#pricing` },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}/#faq`,
      inLanguage: "ar",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  )
}
