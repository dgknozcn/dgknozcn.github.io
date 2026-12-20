"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { LangToggle } from "./lang-toggle"
import { Wordmark } from "./logo"
import { T } from "./t"

const links = [
  { href: "/#games", tr: "Oyunlar", en: "Games" },
  { href: "/#crimson-night", tr: "Crimson Night", en: "Crimson Night" },
  { href: "/crimson-night/wiki", tr: "Wiki", en: "Wiki" },
  { href: "/#apps", tr: "Uygulamalar", en: "Apps" },
  { href: "/#contact", tr: "İletişim", en: "Contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        aria-label="Main"
        className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full border px-3 py-2 pl-5 transition-all duration-300",
          scrolled ? "border-white/10 bg-black/60 shadow-[0_8px_40px_-12px_rgba(0,0,0,.8)] backdrop-blur-xl" : "border-transparent bg-transparent"
        )}
      >
        <a href="/" aria-label="Ozars Studio"><Wordmark /></a>
        <div className="flex items-center gap-1">
          <ul className="mr-2 hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground">
                  <T tr={l.tr} en={l.en} />
                </a>
              </li>
            ))}
          </ul>
          <LangToggle />
        </div>
      </nav>
    </header>
  )
}
