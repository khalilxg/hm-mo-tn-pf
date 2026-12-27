import type { MetadataRoute } from "next"

const SITE = "https://legale.morched.tn"

// The three language versions of the home page point to each other (hreflang).
const homeAlternates = {
  languages: {
    "ar-TN": `${SITE}/`,
    "fr-TN": `${SITE}/fr`,
    en: `${SITE}/en`,
    "x-default": `${SITE}/`,
  },
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: `${SITE}/`, lastModified: now, changeFrequency: "weekly", priority: 1, alternates: homeAlternates },
    { url: `${SITE}/fr`, lastModified: now, changeFrequency: "weekly", priority: 0.9, alternates: homeAlternates },
    { url: `${SITE}/en`, lastModified: now, changeFrequency: "weekly", priority: 0.9, alternates: homeAlternates },
    { url: `${SITE}/boutiques`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/cgv`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/mentions-legales`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/politique-de-confidentialite`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ]
}
