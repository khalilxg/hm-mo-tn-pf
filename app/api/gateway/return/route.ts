import { NextRequest, NextResponse } from "next/server"
import { isPaymentId } from "@/lib/flouci"
import { LTD_RETURN_URL } from "@/lib/gateway"

export const dynamic = "force-dynamic"

/**
 * Flouci brings the buyer back here; we pass them on to ltd.morched.tn, always the same address.
 * Nothing is granted here: ltd.morched.tn asks the signed API above what was really paid.
 */
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("payment_id")
  const target = new URL(LTD_RETURN_URL)
  if (isPaymentId(id)) target.searchParams.set("payment_id", id)
  return NextResponse.redirect(target, 303)
}
