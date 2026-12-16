import { HomePage } from "@/components/home-page"
import { homeMetadata } from "@/lib/seo"

export const metadata = homeMetadata("fr")

export default function Page() {
  return <HomePage lang="fr" />
}
