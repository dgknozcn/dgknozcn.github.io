import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/site/hero"
import { Navbar } from "@/components/site/navbar"
import { Contact, CrimsonNight, Games, Principles, TagStrip } from "@/components/site/sections"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TagStrip />
        <Games />
        <CrimsonNight />
        <Principles />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
