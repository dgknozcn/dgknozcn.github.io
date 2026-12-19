"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function LangToggle({ className }: { className?: string }) {
  const [lang, setLang] = useState<"tr" | "en">("tr")

  useEffect(() => {
    setLang(document.documentElement.dataset.lang === "en" ? "en" : "tr")
  }, [])

  const set = (l: "tr" | "en") => {
    document.documentElement.dataset.lang = l
    document.documentElement.lang = l
    try { localStorage.setItem("ozars-lang", l) } catch {}
    setLang(l)
  }

  return (
    <div role="group" aria-label="Language" className={cn("flex rounded-full border border-white/10 p-0.5 text-[11px] font-semibold tracking-wider", className)}>
      {(["tr", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => set(l)}
          className={cn(
            "rounded-full px-2.5 py-1.5 uppercase transition-colors focus-visible:outline-2 focus-visible:outline-crimson-soft",
            lang === l ? "bg-foreground text-background" : "text-muted hover:text-foreground"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
