import "server-only"
import { createHmac, timingSafeEqual } from "crypto"
import type { NextRequest } from "next/server"

/**
 * Payment gateway for the other AIBC services (today: shop licences of ltd.morched.tn).
 *
 * Only a server that knows LTD_GATEWAY_SECRET can use it. Each call carries
 *   X-Morched-Timestamp: unix seconds
 *   X-Morched-Signature: hex HMAC-SHA256 of "timestamp\nMETHOD\npath\nbody"
 * The order reference is given to Flouci as it is ("licence-boutique-…"), so what is sold stays readable
 * in the Flouci dashboard.
 */
const MAX_AGE_SECONDS = 300

export const LTD_REFERENCE = /^licence-boutique-[a-z0-9-]{1,33}$/
export const LTD_RETURN_URL = process.env.LTD_RETURN_URL || "https://ltd.morched.tn/licence/retour"
export const MIN_MILLIMES = 100
export const MAX_MILLIMES = 5_000_000

export function isSigned(req: NextRequest, body = ""): boolean {
  const secret = process.env.LTD_GATEWAY_SECRET || ""
  const timestamp = req.headers.get("x-morched-timestamp") || ""
  const given = req.headers.get("x-morched-signature") || ""

  if (secret.length < 32 || !/^\d{10}$/.test(timestamp) || !/^[a-f0-9]{64}$/.test(given)) return false
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > MAX_AGE_SECONDS) return false

  const expected = createHmac("sha256", secret)
    .update(`${timestamp}\n${req.method}\n${req.nextUrl.pathname}\n${body}`)
    .digest()
  return timingSafeEqual(expected, Buffer.from(given, "hex"))
}
