import { createHash, randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { isPaymentId, readPayment } from "@/lib/flouci";
import { SUBSCRIPTION_PRICE_MILLIMES, SUBSCRIPTION_TRACKING } from "@/lib/pricing";
import {
  BOT_API_URL,
  BOT_URL,
  BOT_WORKSPACE as WORKSPACE,
  WORKSPACE_PATH,
  getBotApiKey,
} from "@/lib/bot-config";
const SHOP_URL = process.env.NEXT_PUBLIC_BASE_URL!;

/**
 * GET /api/flouci/verify?payment_id=xxx
 *
 * Flouci appends ?payment_id=<ID> to BOTH success_link and fail_link.
 * We ALWAYS verify the real status via the API — never trust the redirect path.
 *
 * Access is given only when Flouci says all three: the payment succeeded, it was started by our subscribe
 * button (tracking id "order_…", so a donation or a shop licence does not count), and the full price was paid.
 * The account name comes from the payment id: opening the same link twice leads to the same account.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const paymentId = searchParams.get("payment_id");

  if (!isPaymentId(paymentId)) {
    console.error("Flouci verify: no payment_id in query string");
    return NextResponse.redirect(`${SHOP_URL}/?flouci=error`);
  }

  try {
    // 1. Verify real payment status from Flouci
    const payment = await readPayment(paymentId);

    if (!payment || payment.status === "FAILURE") {
      return NextResponse.redirect(`${SHOP_URL}/?flouci=failed`);
    }

    // PENDING / EXPIRED → the buyer backed out or timed out
    if (payment.status !== "SUCCESS") {
      return NextResponse.redirect(`${SHOP_URL}/?flouci=cancelled`);
    }

    if (
      !payment.tracking.startsWith(SUBSCRIPTION_TRACKING) ||
      payment.amount < Number(SUBSCRIPTION_PRICE_MILLIMES)
    ) {
      console.warn("Flouci verify: this payment is not a full subscription", payment.tracking, payment.amount);
      return NextResponse.redirect(`${SHOP_URL}/?flouci=failed`);
    }

    // 2. Payment confirmed — provision bot user
    const username = `p${createHash("sha256").update(paymentId).digest("hex").slice(0, 13)}`; // 14 chars, under the 15 limit
    const API_KEY = getBotApiKey();

    const userRes = await fetch(`${BOT_API_URL}/admin/users/new`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password: `Pp1${randomBytes(18).toString("base64url")}!`,
        role: "default",
      }),
    });

    const userData = await userRes.json();
    const userId = userData.user?.id ?? (await findUserId(username, API_KEY));

    if (!userId) {
      console.error("Bot user creation failed:", userData);
      return NextResponse.redirect(`${SHOP_URL}/?flouci=usererror`);
    }

    // 3. Add to workspace
    await fetch(
      `${BOT_API_URL}/admin/workspaces/${WORKSPACE}/manage-users`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userIds: [userId], reset: false }),
      }
    );

    // 4. Issue SSO token → redirect to bot
    const tokenRes = await fetch(
      `${BOT_API_URL}/users/${userId}/issue-auth-token`,
      {
        method: "GET",
        headers: { Authorization: `Bearer ${API_KEY}` },
      }
    );

    const { token: ssoToken } = await tokenRes.json();

    return NextResponse.redirect(
      `${BOT_URL}/sso/simple?token=${ssoToken}&redirectTo=${WORKSPACE_PATH}`
    );
  } catch (err) {
    console.error("Flouci verify route error:", err);
    return NextResponse.redirect(`${SHOP_URL}/?flouci=error`);
  }
}

/** The account made when this payment was first used, if there is one. */
async function findUserId(username: string, apiKey: string): Promise<number | undefined> {
  const res = await fetch(`${BOT_API_URL}/admin/users`, {
    headers: { Authorization: `Bearer ${apiKey}` },
    cache: "no-store",
  });
  const data = await res.json();
  return data.users?.find((user: { id: number; username: string }) => user.username === username)?.id;
}
