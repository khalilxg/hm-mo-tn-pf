"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { isAllowed, isShopName, placeOrder } from "@/lib/gateway"

/** Order days for a shop. The price is computed by ltd.morched.tn and checked again with Flouci after the payment. */
export async function orderDays(shop: string, form: FormData) {
  if (!isShopName(shop)) redirect("/boutiques")

  const days = Number(form.get("days"))
  const code = String(form.get("code") ?? "").trim().slice(0, 40)
  const page = (state: string) => `/boutiques/${shop}?etat=${state}${Number.isInteger(days) ? `&jours=${days}` : ""}`

  if (!Number.isInteger(days) || days < 1 || days > 365) redirect(`/boutiques/${shop}?etat=jours`)

  // The proxy in front of this site writes the last address of the list: the ones before it can be invented.
  const ip = headers().get("x-forwarded-for")?.split(",").pop()?.trim() || "0.0.0.0"
  const states: Record<string, string> = { code: "code", busy: "occupe" }
  let target = page("indisponible")

  try {
    const { status, data } = await placeOrder(shop, { days, code, ip })
    target = status === 200 && isAllowed(data.url) ? data.url : page(states[data.error] ?? "indisponible")
  } catch (err) {
    console.error("[boutiques] order not placed:", err instanceof Error ? err.message : err)
  }

  redirect(target)
}
