import { arrow, type Lang } from "@/lib/i18n"

export const LTD_URL = "https://ltd.morched.tn"

const TEXT: Record<Lang, { title: string; intro: string; caps: [string, string][]; cta: string; renew: string; seller: string }> = {
  ar: {
    title: "متجر إلكتروني لمؤسستك",
    intro: "خدمة أخرى من منظومة مرشد، على موقع ltd.morched.tn: موقع وصندوق وفواتير جاهزة في نحو عشرين دقيقة.",
    caps: [
      ["متجر جاهز", "منتجاتك وصورك وطلباتك في مكان واحد، على الهاتف والحاسوب."],
      ["صندوق وفواتير", "بيع في المحل وعبر الإنترنت، مع التذاكر والفواتير."],
      ["رخصة بعدد الأيام", "تختار عدد الأيام، ويظهر السعر قبل الدفع."],
    ],
    cta: "إنشاء متجري",
    renew: "رخصة المتجر",
    seller: "البائع: AIBC SARL، نفس الشركة الناشرة لهذا الموقع. يتم دفع الرخص عبر legale.morched.tn بواسطة Flouci.",
  },
  fr: {
    title: "Une boutique en ligne pour votre entreprise",
    intro: "Un autre service de l’écosystème Morched, sur ltd.morched.tn : le site, la caisse et les factures, prêts en une vingtaine de minutes.",
    caps: [
      ["Boutique prête", "Vos produits, vos photos et vos commandes au même endroit, sur téléphone et ordinateur."],
      ["Caisse et factures", "Vendez au comptoir et en ligne, avec tickets et factures."],
      ["Licence au jour", "Vous choisissez le nombre de jours. Le prix s’affiche avant de payer."],
    ],
    cta: "Créer ma boutique",
    renew: "La licence de boutique",
    seller: "Vendeur : AIBC SARL, la société qui édite aussi ce site. Les licences se paient par legale.morched.tn avec Flouci.",
  },
  en: {
    title: "An online shop for your business",
    intro: "Another service of the Morched ecosystem, at ltd.morched.tn: website, till and invoices, ready in about twenty minutes.",
    caps: [
      ["A ready shop", "Your products, photos and orders in one place, on phone and computer."],
      ["Till and invoices", "Sell at the counter and online, with receipts and invoices."],
      ["Licence by the day", "You choose the number of days. The price shows before you pay."],
    ],
    cta: "Create my shop",
    renew: "The shop licence",
    seller: "Seller: AIBC SARL, the company that also publishes this site. Licences are paid through legale.morched.tn with Flouci.",
  },
}

/** ltd.morched.tn, the shop service of the same company, whose licences are paid through this site. */
export function ShopsSection({ lang = "ar" }: { lang?: Lang }) {
  const t = TEXT[lang]
  return (
    <section>
      <div className="wrap">
        <div className="head rv" id="shops">
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <div className="caps">
          {t.caps.map(([title, text], i) => (
            <div className="rv" key={title} style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="actions">
          <a className="btn btn-primary" href={`${LTD_URL}/clone`} target="_blank" rel="noopener">
            {t.cta} <span className="arrow">{arrow(lang)}</span>
          </a>
          <a className="btn btn-ghost" href="/boutiques">{t.renew}</a>
        </div>
        <p className="note">{t.seller}</p>
      </div>
    </section>
  )
}
