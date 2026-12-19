import type { Metadata } from "next"
import { Footer } from "@/components/site/footer"
import { Navbar } from "@/components/site/navbar"
import content from "./content.json"

export const metadata: Metadata = {
  title: "Crimson Night: Blood Moon – Gizlilik Politikası / Privacy Policy",
  description: "Privacy policy for Crimson Night: Blood Moon by Ozars Studio.",
}

// Text is the published policy, kept verbatim in content.json.
export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-28 pt-40">
        <section data-l="tr" lang="tr">
          <p className="text-sm font-medium text-crimson-soft">Crimson Night: Blood Moon</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.035em] md:text-5xl">Gizlilik Politikası</h1>
          <div className="legal mt-8" dangerouslySetInnerHTML={{ __html: content.tr }} />
        </section>
        <section data-l="en" lang="en">
          <p className="text-sm font-medium text-crimson-soft">Crimson Night: Blood Moon</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.035em] md:text-5xl">Privacy Policy</h1>
          <div className="legal mt-8" dangerouslySetInnerHTML={{ __html: content.en }} />
        </section>
      </main>
      <Footer />
    </>
  )
}
