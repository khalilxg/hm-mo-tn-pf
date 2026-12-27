'use server'

import { redirect } from 'next/navigation'
import { createPayment } from '@/lib/flouci'
import { DONATION_TRACKING, SUBSCRIPTION_PRICE_MILLIMES, SUBSCRIPTION_TRACKING } from '@/lib/pricing'

import {
  BOT_API_URL,
  BOT_URL,
  BOT_WORKSPACE as WORKSPACE,
  WORKSPACE_PATH,
  ENTERPRISE_URL,
  getBotApiKey,
} from '@/lib/bot-config'

// ENTERPRISE_URL (NEXT_PUBLIC_ENTERPRISE_URL, default BOT_URL) is the platform
// that hosts every enterprise workspace — see lib/bot-config.ts.

// NOTE: a 'use server' file may only export async functions — that's why
// the price constants live in @/lib/pricing instead of being exported here.

function shortId() {
  return Math.random().toString(36).slice(2, 10); // 8 chars
}

// ─── STUDENT / TEST USER (10-message limit, "loi" workspace) ────────────────
// This is the flow behind the "student test" entry points: the hero's free
// button and, conceptually, the quick-test chat bubble in the corner.

export async function handleFreeStart() {
  const API_KEY = getBotApiKey();
  const username = `f_${shortId()}`; // "f_xxxxxxxx" = 10 chars

  try {
    const userRes = await fetch(`${BOT_API_URL}/admin/users/new`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password: "TempPassword123!", role: "default" }),
    });

    const userData = await userRes.json();
    const userId = userData.user?.id;
    if (!userId) throw new Error(`User creation failed: ${JSON.stringify(userData)}`);

    await fetch(`${BOT_API_URL}/admin/workspaces/${WORKSPACE}/manage-users`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userIds: [userId], reset: false }),
    });

    const tokenRes = await fetch(`${BOT_API_URL}/users/${userId}/issue-auth-token`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${API_KEY}` },
    });

    const { token } = await tokenRes.json();
    redirect(`${BOT_URL}/sso/simple?token=${token}&redirectTo=${WORKSPACE_PATH}`);
  } catch (error: any) {
    if (error.message === "NEXT_REDIRECT") throw error;
    console.error("Free SSO flow failed:", error);
    redirect(BOT_URL);
  }
}

// ─── ENTERPRISE USER (redirects to the main/bigger Morched platform) ────────
// Same SSO mechanism as the student flow, but: (1) the account is tagged as
// an enterprise lead (`e_` prefix) so it's easy to filter in the AnythingLLM
// admin panel, and (2) instead of dropping the user straight into the "loi"
// workspace, it sends them to the platform root so they land on the general
// workspace view (where every workspace the account can see is listed) —
// i.e. "the bigger platform / main workspaces" rather than a single one.
//
// TODO(morched): if enterprise clients should ultimately land on a separate
// domain/app entirely, set NEXT_PUBLIC_ENTERPRISE_URL in .env — see
// ENTERPRISE_URL above. Right now it falls back to the same BOT_URL.

export async function handleEnterpriseStart() {
  const API_KEY = getBotApiKey();
  const username = `e_${shortId()}`; // "e_xxxxxxxx" = 10 chars

  try {
    const userRes = await fetch(`${BOT_API_URL}/admin/users/new`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password: "TempPassword123!", role: "default" }),
    });

    const userData = await userRes.json();
    const userId = userData.user?.id;
    if (!userId) throw new Error(`User creation failed: ${JSON.stringify(userData)}`);

    await fetch(`${BOT_API_URL}/admin/workspaces/${WORKSPACE}/manage-users`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userIds: [userId], reset: false }),
    });

    const tokenRes = await fetch(`${BOT_API_URL}/users/${userId}/issue-auth-token`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${API_KEY}` },
    });

    const { token } = await tokenRes.json();
    // No `redirectTo` → lands on the main platform view instead of one
    // single workspace.
    redirect(`${ENTERPRISE_URL}/sso/simple?token=${token}`);
  } catch (error: any) {
    if (error.message === "NEXT_REDIRECT") throw error;
    console.error("Enterprise SSO flow failed:", error);
    redirect(ENTERPRISE_URL);
  }
}

// ─── DONATION (Flouci) ────────────────────────────────────────────────────
// A donation isn't a subscription: it doesn't grant chat access, so it uses
// its own verify route (/api/flouci/verify-donation) that redirects back to
// the homepage on the same domain instead of provisioning a bot account.
// `amount` is passed in millimes from the donation form (see donation-button.tsx).

export async function handleDonationStart(amount: string) {
  const shopUrl = process.env.NEXT_PUBLIC_BASE_URL!;
  const millimes = Number(amount);

  try {
    if (!Number.isInteger(millimes) || millimes < 1000 || millimes > 10_000_000) {
      throw new Error("invalid donation amount");
    }

    const { link } = await createPayment(millimes, `${shopUrl}/api/flouci/verify-donation`, `${DONATION_TRACKING}${shortId()}`);

    redirect(link);
  } catch (error: any) {
    if (error.message === "NEXT_REDIRECT") throw error;
    console.error("Flouci donation redirect failed:", error);
    redirect(`${shopUrl}/?donation=error`);
  }
}

// The price is always the one of lib/pricing.ts: whatever the browser sends is ignored, because a buyer can
// change it. Flouci sends the buyer back to the verify route, which asks Flouci what was really paid.

export async function handleFlouciStart() {
  const shopUrl = process.env.NEXT_PUBLIC_BASE_URL!;

  try {
    const { link } = await createPayment(
      Number(SUBSCRIPTION_PRICE_MILLIMES),
      `${shopUrl}/api/flouci/verify`,
      `${SUBSCRIPTION_TRACKING}${shortId()}`,
    );

    redirect(link);
  } catch (error: any) {
    if (error.message === "NEXT_REDIRECT") throw error;
    console.error("Flouci redirect failed:", error);
    redirect(`${shopUrl}/?flouci=error`);
  }
}
