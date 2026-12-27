import { NextRequest, NextResponse } from "next/server"
import { isPaymentId, readPayment } from "@/lib/flouci"
import { isSigned, LTD_REFERENCE } from "@/lib/gateway"

export const dynamic = "force-dynamic"

/** GET /api/gateway/payments/{id} → {status, amount, reference}, read from Flouci. Only this service's payments. */
export async function GET(req: NextRequest) {
  if (!isSigned(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 })

  const id = decodeURIComponent(req.nextUrl.pathname.split("/").pop() || "")
  if (!isPaymentId(id)) return NextResponse.json({ error: "invalid_id" }, { status: 422 })

  try {
    const payment = await readPayment(id)
    if (!payment || !LTD_REFERENCE.test(payment.tracking)) {
      return NextResponse.json({ error: "not_found" }, { status: 404 })
    }
    return NextResponse.json({ status: payment.status, amount: payment.amount, reference: payment.tracking })
  } catch (err) {
    console.error("[gateway] payment not read:", err instanceof Error ? err.message : err)
    return NextResponse.json({ error: "payment_unavailable" }, { status: 502 })
  }
}
