import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LTD_URL } from "@/components/shops-section"
import { readShop, isShopName } from "@/lib/gateway"
import { orderDays } from "./actions"
import { OrderForm } from "./order-form"
import "./order.css"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Abonnement de boutique en ligne - Morched",
  description: "Garder une boutique en ligne : choisissez le nombre de jours et payez avec Flouci.",
  robots: { index: false, follow: false },
}

const MESSAGES: Record<string, string> = {
  code: "Code administrateur incorrect. Pour payer, laissez ce champ vide.",
  jours: "Choisissez entre 1 et 365 jours.",
  occupe: "Trop d’essais. Attendez une minute, puis recommencez.",
  refuse: "Paiement non confirmé. Si vous avez été débité, attendez quelques minutes : les jours s’ajoutent tout seuls.",
  attente: "La vérification prend plus de temps. Ne payez pas une deuxième fois : les jours s’ajoutent tout seuls dans quelques minutes.",
  indisponible: "Le paiement est indisponible pour le moment. Rien n’a été débité. Réessayez dans quelques minutes.",
}

type Props = { params: { shop: string }; searchParams: { etat?: string; jours?: string } }

/** The order page of one shop: visitors of an expired shop of ltd.morched.tn are led here. */
export default async function ShopOrderPage({ params, searchParams }: Props) {
  if (!isShopName(params.shop)) notFound()

  const shop = await readShop(params.shop).catch((err) => {
    console.error("[boutiques] shop not read:", err instanceof Error ? err.message : err)
    return null
  })
  if (shop?.status === 404) notFound()

  const ready = shop?.status === 200 ? (shop.data as { host: string; is_paused: boolean; open_url: string; prices: number[] }) : null
  const asked = Number(searchParams.jours)
  const message = MESSAGES[String(searchParams.etat ?? "")]

  return (
    <div className="mz order" dir="ltr" lang="fr">
      <a className="order-clone" href={`${LTD_URL}/clone?de=${params.shop}`}>
        Envie d’une autre boutique ? <span>Créer la mienne</span>
      </a>
      <main>
        {/* The logo is not a link, so that the buyer stays on the payment. To delete: <Link className="logo" href="/fr"> */}
        <div className="logo">
          <img src="/img/logo.png" alt="" />
          Morched
        </div>
        <div className="order-card">
          {ready === null ? (
            <>
              <h1>Un instant</h1>
              <p>Cette page ne répond pas pour le moment. Rien n’a été débité. Réessayez dans quelques minutes.</p>
            </>
          ) : (
            <>
              <h1>{ready.is_paused ? "Abonnement terminé" : "Ajouter des jours"}</h1>
              <p>
                {ready.is_paused
                  ? "Cette boutique est en pause. Ses produits et ses commandes sont gardés."
                  : "Cette boutique est ouverte. Les jours achetés s’ajoutent à ceux qui restent."}{" "}
                <strong>Tout le monde peut payer, sans compte.</strong>
              </p>
              {message && <p className="error" role="alert">{message}</p>}
              <span className="label" id="shop-label">Boutique</span>
              <div className="shop" aria-labelledby="shop-label" aria-disabled="true">{ready.host}</div>
              {/* A new form at each answer, so that a refused code does not stay in its field. */}
              <OrderForm
                key={Date.now()}
                action={orderDays.bind(null, params.shop)}
                prices={ready.prices}
                initialDays={Number.isInteger(asked) && asked >= 1 && asked <= 365 ? asked : 30}
              />
              {!ready.is_paused && <p className="hint"><a href={ready.open_url}>Ouvrir la boutique</a></p>}
            </>
          )}
          <p className="hint">
            Abonnement de boutique en ligne, service ltd.morched.tn. Vendeur : AIBC SARL. Paiement sécurisé par Flouci.{" "}
            {/* To delete: <Link href="/boutiques">En savoir plus</Link> */}
            <a href="/cgv" target="_blank" rel="noopener">Conditions de vente</a>
          </p>
        </div>
      </main>
    </div>
  )
}
