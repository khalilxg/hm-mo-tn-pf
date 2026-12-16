import { HomePage } from "@/components/home-page"
import { homeMetadata } from "@/lib/seo"

export const metadata = homeMetadata("en")

export default function Page() {
  return <HomePage lang="en" />
}
