import { NextRequest, NextResponse } from "next/server"
import { createPayment } from "@/lib/flouci"
import { isSigned, LTD_REFERENCE, MAX_MILLIMES, MIN_MILLIMES } from "@/lib/gateway"

/** POST /api/gateway/payments {reference, amount} → {payment_id, link}. Signed calls only (lib/gateway.ts). */
export async function POST(req: NextRequest) {
  const body = await req.text()
  if (!isSigned(req, body)) return NextResponse.json({ error: "unauthorized" }, { status: 401 })

  let order: { reference?: unknown; amount?: unknown }
  try {
    order = JSON.parse(body)
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 })
  }

  const { reference, amount } = order ?? {}
  if (
    typeof reference !== "string" ||
    !LTD_REFERENCE.test(reference) ||
    typeof amount !== "number" ||
    !Number.isInteger(amount) ||
    amount < MIN_MILLIMES ||
    amount > MAX_MILLIMES
  ) {
    return NextResponse.json({ error: "invalid_order" }, { status: 422 })
  }

  try {
    const payment = await createPayment(amount, `${process.env.NEXT_PUBLIC_BASE_URL}/api/gateway/return`, reference)
    return NextResponse.json({ payment_id: payment.paymentId, link: payment.link })
  } catch (err) {
    console.error("[gateway] payment not created:", err instanceof Error ? err.message : err)
    return NextResponse.json({ error: "payment_unavailable" }, { status: 502 })
  }
}
