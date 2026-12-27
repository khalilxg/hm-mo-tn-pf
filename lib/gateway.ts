import "server-only"
import { createHmac, timingSafeEqual } from "crypto"
import type { NextRequest } from "next/server"

/**
 * Payment gateway for the other AIBC services (today: shop licences of ltd.morched.tn).
 *
 * Only a server that knows LTD_GATEWAY_SECRET can use it. Each call carries
 *   X-Morched-Timestamp: unix seconds
 *   X-Morched-Signature: hex HMAC-SHA256 of "timestamp\nMETHOD\npath\nbody"
 * The order reference is given to Flouci as it is ("abonnement-boutique-…"), so what is sold stays readable
 * in the Flouci dashboard.
 */
const MAX_AGE_SECONDS = 300

export const LTD_REFERENCE = /^(abonnement|licence)-boutique-[a-z0-9-]{1,30}$/
export const LTD_RETURN_URL = process.env.LTD_RETURN_URL || "https://ltd.morched.tn/licence/retour"
export const MIN_MILLIMES = 100
export const MAX_MILLIMES = 5_000_000

export function isSigned(req: NextRequest, body = ""): boolean {
  const secret = process.env.LTD_GATEWAY_SECRET || ""
  const timestamp = req.headers.get("x-morched-timestamp") || ""
  const given = req.headers.get("x-morched-signature") || ""

  if (secret.length < 32 || !/^\d{10}$/.test(timestamp) || !/^[a-f0-9]{64}$/.test(given)) return false
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > MAX_AGE_SECONDS) return false

  return timingSafeEqual(
    Buffer.from(sign(timestamp, req.method, req.nextUrl.pathname, body), "hex"),
    Buffer.from(given, "hex"),
  )
}

const sign = (timestamp: string, method: string, path: string, body: string) =>
  createHmac("sha256", process.env.LTD_GATEWAY_SECRET || "").update(`${timestamp}\n${method}\n${path}\n${body}`).digest("hex")

const LTD_API_URL = (process.env.LTD_API_URL || "https://ltd.morched.tn").replace(/\/+$/, "")

/** An address given by ltd.morched.tn to send the visitor to: Flouci, the shop, or its order page. */
export const isAllowed = (url: unknown): url is string => typeof url === "string" && /^https?:\/\//.test(url)

export const isShopName = (name: unknown): name is string => typeof name === "string" && /^[a-z0-9-]{1,63}$/.test(name)

/** What the order page shows about a shop. */
export const readShop = (shop: string) => callLtd("GET", `/api/morched/gateway/shops/${shop}`)

/** Place an order: the answer holds the page to open next. */
export const placeOrder = (shop: string, order: { days: number; code: string; ip: string }) =>
  callLtd("POST", `/api/morched/gateway/shops/${shop}`, JSON.stringify(order))

/** Say that a buyer came back from Flouci: ltd.morched.tn checks the payment, opens the shop and answers its address. */
export const confirmPayment = (paymentId: string) => callLtd("POST", `/api/morched/gateway/payments/${paymentId}`, "{}")

/** Call ltd.morched.tn, signed the same way as the calls we receive. */
async function callLtd(method: "GET" | "POST", path: string, body = "") {
  const timestamp = String(Math.floor(Date.now() / 1000))
  const res = await fetch(LTD_API_URL + path, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Morched-Timestamp": timestamp,
      "X-Morched-Signature": sign(timestamp, method, path, body),
    },
    body: body || undefined,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(40_000),
  })
  return { status: res.status, data: await res.json().catch(() => ({})) }
}
