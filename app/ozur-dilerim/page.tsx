import type { Metadata } from "next"
import { Apology } from "./apology"

export const metadata: Metadata = {
  title: "Hilal beni affeder misin?",
  description: "Hilal beni affeder misin?",
  robots: { index: false, follow: false },
  openGraph: null,
  twitter: null,
}

export default function ApologyPage() {
  return <Apology />
}
