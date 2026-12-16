import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import "./morched-theme.css"
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google"
import { headers } from "next/headers"
import ClientLayout from "./ClientLayout"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["400", "700"] })

const SITE = "https://legale.morched.tn"
const TITLE = "مرشد | المساعد القانوني الذكي في تونس"
const DESCRIPTION =
  "مرشد، المساعد القانوني الذكي في تونس: افهم القانون التونسي وراجعه بالاعتماد على أكثر من 5000 وثيقة قانونية. تجربة مجانية واشتراك بـ 94 دينارًا في السنة."
const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "مرشد — المساعد القانوني الذكي في تونس",
  type: "image/jpeg",
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "مرشد",
  keywords: [
    "مرشد",
    "مرشد قانون",
    "مرشد القانوني التونسي",
    "القانون التونسي",
    "مساعد قانوني ذكي",
    "ذكاء اصطناعي قانوني",
    "طلبة الحقوق",
    "مراجعة القانون",
    "الرائد الرسمي",
    "Morched",
    "droit tunisien",
    "assistant juridique IA",
    "Tunisie",
    "AIBC",
  ],
  authors: [{ name: "AIBC SARL", url: "https://web.aibc.tn" }],
  creator: "AIBC SARL",
  publisher: "AIBC SARL",
  category: "education",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "مرشد",
    locale: "ar_TN",
    alternateLocale: ["fr_TN"],
    title: TITLE,
    description: "افهم القانون التونسي وراجع دروسك ومراجعك بمساعدة مرشد، المساعد القانوني الذكي في تونس.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "مساعدة ذكية لفهم القانون التونسي ومراجعته.",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "مرشد",
  },
}

export const viewport = {
  themeColor: "#E70013",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = headers().get("x-mz-lang") ?? "ar"
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`font-sans ${inter.variable} ${jetbrainsMono.variable} ${playfair.variable}`}>
        {children}
        <ClientLayout />
      </body>
    </html>
  )
}
