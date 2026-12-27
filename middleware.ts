import { NextResponse, type NextRequest } from "next/server"

/**
 * Tells the root layout which language the page is in, so it can output the
 * right <html lang dir> on the server: Arabic (rtl) on "/", French on /fr and the
 * French legal pages, English on /en.
 */
const FRENCH_PAGES = ["/boutiques", "/cgv", "/mentions-legales", "/politique-de-confidentialite"]

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname
  const lang =
    path === "/fr" || path.startsWith("/fr/") || FRENCH_PAGES.some((p) => path === p || path.startsWith(`${p}/`))
      ? "fr"
      : path === "/en" || path.startsWith("/en/")
        ? "en"
        : "ar"
  const headers = new Headers(req.headers)
  headers.set("x-mz-lang", lang)
  return NextResponse.next({ request: { headers } })
}

export const config = {
  // pages only: skip API routes, Next internals and static files
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
}
