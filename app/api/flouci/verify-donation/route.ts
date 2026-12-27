import { NextRequest, NextResponse } from "next/server";
import { isPaymentId, readPayment } from "@/lib/flouci";
import { DONATION_TRACKING } from "@/lib/pricing";

const SHOP_URL = process.env.NEXT_PUBLIC_BASE_URL!;

/**
 * GET /api/flouci/verify-donation?payment_id=xxx
 *
 * Same verification logic as /api/flouci/verify, but for donations: a
 * donation doesn't grant chat access, so on success we simply send the
 * donor back to the homepage (same domain) with `?donation=success` so the
 * page can show a thank-you message — instead of provisioning a bot user
 * and redirecting to the workspace like the subscription flow does.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const paymentId = searchParams.get("payment_id");

  if (!isPaymentId(paymentId)) {
    console.error("Donation verify: no payment_id in query string");
    return NextResponse.redirect(`${SHOP_URL}/?donation=error`);
  }

  try {
    const payment = await readPayment(paymentId);

    if (!payment || payment.status === "FAILURE" || !payment.tracking.startsWith(DONATION_TRACKING)) {
      return NextResponse.redirect(`${SHOP_URL}/?donation=failed`);
    }

    if (payment.status !== "SUCCESS") {
      return NextResponse.redirect(`${SHOP_URL}/?donation=cancelled`);
    }

    return NextResponse.redirect(`${SHOP_URL}/?donation=success`);
  } catch (err) {
    console.error("Donation verify route error:", err);
    return NextResponse.redirect(`${SHOP_URL}/?donation=error`);
  }
}
