import type { Metadata } from "next"
import Link from "next/link"
import { ContactInfoSection, EditeurSection, Section } from "@/components/legal-content"
import { LTD_URL } from "@/components/shops-section"

export const metadata: Metadata = {
  alternates: { canonical: "/boutiques" },
  title: "Abonnement de boutique en ligne - ltd.morched.tn",
  description: "La licence de boutique en ligne de ltd.morched.tn, vendue par AIBC SARL et payée avec Flouci.",
}

/** What a shop licence is, who sells it and how it is paid: the page to show for payments of ltd.morched.tn. */
export default function ShopLicencePage() {
  return (
    <main dir="ltr" className="min-h-screen bg-white py-16 px-4">
      <div className="container mx-auto max-w-3xl text-sm leading-relaxed space-y-6 text-gray-800">
        <Link href="/fr" className="text-red-800 underline text-sm">
          ← Retour à l'accueil
        </Link>
        <h1 className="text-2xl font-bold text-red-950">Abonnement de boutique en ligne</h1>
        <Section title="Le service">
          <p>
            <strong>ltd.morched.tn</strong> crée la boutique en ligne d'une entreprise : site, caisse, commandes et
            factures. C'est un service de l'écosystème Morched, édité par la même société que ce site.
          </p>
          <p>La licence garde la boutique en ligne pendant le nombre de jours acheté, de 1 à 365.</p>
        </Section>
        <Section title="Prix et paiement">
          <p>Le prix dépend du nombre de jours. Il s'affiche en dinars tunisiens avant le paiement.</p>
          <p>
            Le paiement se fait avec <strong>Flouci</strong>, par <strong>legale.morched.tn</strong>. Les jours sont
            ajoutés dès que Flouci confirme le paiement. Aucun compte n'est demandé : toute personne peut payer pour une
            boutique.
          </p>
          <p>
            <a href={`${LTD_URL}/licence`} className="text-red-800 underline">
              Acheter ou prolonger une licence
            </a>
          </p>
          <p>
            Ces ventes suivent nos{" "}
            <Link href="/cgv" className="text-red-800 underline">
              conditions générales de vente
            </Link>
            .
          </p>
        </Section>
        <EditeurSection />
        <ContactInfoSection />
      </div>
    </main>
  )
}
