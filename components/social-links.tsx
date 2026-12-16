import { dict, type Lang } from "@/lib/i18n"

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.8-1.7-2.8-1.71 0-1.97 1.33-1.97 2.7V21h-4V9.5Z" />
  </svg>
)

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46H16.6V4.46A21 21 0 0 0 14.3 4.3c-2.3 0-3.8 1.4-3.8 3.95v2.25H8v3h2.5V21h3Z" />
  </svg>
)

export const BRAND_URL = "https://legale.morched.tn"
export const AIBC_LINKEDIN = "https://www.linkedin.com/company/aibcflow/"
export const MORCHED_FACEBOOK = "https://www.facebook.com/legale.morched.tn/"

/** AIBC LinkedIn + Morched Facebook + the brand URL. `light` for white backgrounds. */
export function SocialLinks({ light = false, lang = "ar" }: { light?: boolean; lang?: Lang }) {
  const t = dict[lang].social
  return (
    <div className={`social${light ? " light" : ""}`}>
      <a className="s" href={AIBC_LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label={t.linkedin}>
        <LinkedInIcon />
      </a>
      <a className="s" href={MORCHED_FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label={t.facebook}>
        <FacebookIcon />
      </a>
      <a className="url" href={BRAND_URL} target="_blank" rel="noopener noreferrer">
        legale.morched.tn
      </a>
    </div>
  )
}
