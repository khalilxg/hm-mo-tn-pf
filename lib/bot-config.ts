// Chatbot (AnythingLLM) settings — all taken from environment variables.
//
//   NEXT_PUBLIC_BOT_URL         bot address, e.g. https://loi.morched.tn
//   NEXT_PUBLIC_BOT_WORKSPACE   workspace slug users land in, e.g. loi
//   NEXT_PUBLIC_BOT_API_URL     (optional) API base, default <BOT_URL>/api/v1
//   NEXT_PUBLIC_ENTERPRISE_URL  (optional) enterprise platform, default BOT_URL
//   BOTAPI                      bot API key — secret, server only (see getBotApiKey)
//
// URL + workspace use the NEXT_PUBLIC_ prefix because the "my workspace"
// buttons in the browser need them too. Change them in your hosting env and
// redeploy (NEXT_PUBLIC_ values are baked in at build time).
// If a value is missing, the previous hardcoded value is used so the site
// never breaks.

const trim = (s: string) => s.replace(/\/+$/, "")

export const BOT_URL = trim(process.env.NEXT_PUBLIC_BOT_URL || "https://loi.morched.tn")
export const BOT_WORKSPACE = (process.env.NEXT_PUBLIC_BOT_WORKSPACE || "loi").trim()
export const BOT_API_URL = trim(process.env.NEXT_PUBLIC_BOT_API_URL || `${BOT_URL}/api/v1`)
export const ENTERPRISE_URL = trim(process.env.NEXT_PUBLIC_ENTERPRISE_URL || BOT_URL)

/** Direct link to the workspace (for existing subscribers). */
export const WORKSPACE_LINK = `${BOT_URL}/workspace/${encodeURIComponent(BOT_WORKSPACE)}`
/** Path passed to the bot's SSO as redirectTo. */
export const WORKSPACE_PATH = `/workspace/${encodeURIComponent(BOT_WORKSPACE)}`

/** Bot API key. Server-only: never import this into a client component. */
export function getBotApiKey(): string {
  const key = process.env.BOTAPI || process.env.BOT_API_KEY
  if (!key) console.error("[morched] BOTAPI env variable is not set")
  return key || ""
}
