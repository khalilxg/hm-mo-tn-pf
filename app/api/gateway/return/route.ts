import { NextRequest, NextResponse } from "next/server"
import { isPaymentId } from "@/lib/flouci"
import { confirmPayment, isAllowed, LTD_RETURN_URL } from "@/lib/gateway"

export const dynamic = "force-dynamic"

/**
 * Flouci brings the buyer back here. We tell ltd.morched.tn, which asks Flouci (through our signed API) what was
 * really paid, opens the shop and answers where the buyer goes: the open shop, or the order page with the reason.
 * If it cannot answer, the buyer goes to its own return page, which does the same check.
 */
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("payment_id")
  if (!isPaymentId(id)) return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL}/boutiques`, 303)

  try {
    const { status, data } = await confirmPayment(id)
    if (status === 200 && isAllowed(data.url)) return NextResponse.redirect(data.url, 303)
    console.error("[gateway] payment not confirmed: HTTP", status)
  } catch (err) {
    console.error("[gateway] payment not confirmed:", err instanceof Error ? err.message : err)
  }

  const target = new URL(LTD_RETURN_URL)
  target.searchParams.set("payment_id", id)
  return NextResponse.redirect(target, 303)
}
