import "server-only"

const FLOUCI_BASE = (process.env.FLOUCI_API_URL || "https://developers.flouci.com/api/v2").replace(/\/+$/, "")

export type FlouciPayment = { status: string; amount: number; tracking: string }

const authorization = () => `Bearer ${process.env.FLOUCI_PUBLIC_KEY}:${process.env.FLOUCI_SECRET_KEY}`

/** Flouci payment ids are short url-safe strings; anything else never reaches the API. */
export const isPaymentId = (id: string | null): id is string => id !== null && /^[A-Za-z0-9_-]{6,120}$/.test(id)

/** Create a payment. Flouci sends the buyer back to `returnUrl` in every case, with ?payment_id=…. */
export async function createPayment(amountMillimes: number, returnUrl: string, tracking: string) {
  const res = await fetch(`${FLOUCI_BASE}/generate_payment`, {
    method: "POST",
    headers: { Authorization: authorization(), "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: String(amountMillimes),
      accept_card: true,
      success_link: returnUrl,
      fail_link: returnUrl,
      developer_tracking_id: tracking,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(25_000),
  })
  const data = await res.json()
  if (!data.result?.success || !data.result?.link || !data.result?.payment_id) {
    throw new Error(`Flouci refused the payment (HTTP ${res.status})`)
  }
  return { paymentId: String(data.result.payment_id), link: String(data.result.link) }
}

/** Ask Flouci itself what happened to a payment. The page the buyer comes back from proves nothing. */
export async function readPayment(paymentId: string): Promise<FlouciPayment | null> {
  const res = await fetch(`${FLOUCI_BASE}/verify_payment/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: authorization() },
    cache: "no-store",
    signal: AbortSignal.timeout(25_000),
  })
  const data = await res.json()
  if (data.success !== true || !data.result) return null
  return {
    status: String(data.result.status ?? ""),
    amount: Number(data.result.amount ?? 0),
    tracking: String(data.result.developer_tracking_id ?? ""),
  }
}
