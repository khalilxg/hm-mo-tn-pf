"use client"

import { useEffect } from "react"
import { PWAInstallPrompt } from "@/components/pwa-install-prompt"
import { DonationButton } from "@/components/donation-button"

/**
 * Browser-only extras shared by every page. The <html>/<body> document itself
 * is rendered on the server in app/layout.tsx, so React can hydrate it as-is
 * (rendering <html> here inside <Suspense> caused a full client re-render).
 */
export default function ClientLayout() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Installability still works without it in most browsers; fail silently.
      })
    }
  }, [])

  return (
    <>
      <PWAInstallPrompt />
      {/* Floating donation / support button. */}
      <DonationButton />
    </>
  )
}
