import type { Metadata } from "next"
import { Apology } from "./apology"

export const metadata: Metadata = {
  title: "Hilal beni affeder misin?",
  description: "Hilal beni affeder misin?",
  // Private page: keep it out of search results, image/video search, caches and snippets.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noimageindex: true,
    nosnippet: true,
    googleBot: { index: false, follow: false, noimageindex: true, nosnippet: true, "max-video-preview": 0, "max-image-preview": "none" },
  },
  openGraph: null,
  twitter: null,
}

export default function ApologyPage() {
  return <Apology />
}
