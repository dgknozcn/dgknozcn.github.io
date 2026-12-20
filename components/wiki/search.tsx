"use client"

import { useEffect, useMemo, useState } from "react"
import { Search } from "lucide-react"

export type SearchItem = { href: string; tr: string; en: string; kindTr: string; kindEn: string; img?: string }

const fold = (s: string) =>
  s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i")

export function WikiSearch({ items }: { items: SearchItem[] }) {
  const [q, setQ] = useState("")
  const [lang, setLang] = useState<"tr" | "en">("tr")
  useEffect(() => {
    const read = () => setLang(document.documentElement.dataset.lang === "en" ? "en" : "tr")
    read()
    const mo = new MutationObserver(read)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] })
    return () => mo.disconnect()
  }, [])

  const hits = useMemo(() => {
    const f = fold(q.trim())
    if (!f) return []
    return items.filter((i) => fold(i.tr).includes(f) || fold(i.en).includes(f)).slice(0, 12)
  }, [q, items])

  return (
    <div className="relative">
      <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/50 px-4 py-3.5 backdrop-blur-xl focus-within:border-crimson-soft/60">
        <Search className="size-5 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={lang === "en" ? "Search monsters, weapons, heroes…" : "Canavar, silah, karakter ara…"}
          aria-label={lang === "en" ? "Search the wiki" : "Wikide ara"}
          className="w-full bg-transparent text-[16px] outline-none placeholder:text-muted/70"
        />
      </label>
      {q.trim() && (
        <ul className="absolute inset-x-0 top-full z-20 mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0d0d10]/95 p-1.5 shadow-2xl backdrop-blur-xl">
          {hits.length === 0 && <li className="px-3 py-3 text-sm text-muted">{lang === "en" ? "No results" : "Sonuç yok"}</li>}
          {hits.map((h) => (
            <li key={h.href}>
              <a href={h.href} className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-white/[0.06]">
                <span className="flex size-8 items-center justify-center">
                  {h.img && <span className="pixelated block size-8 bg-no-repeat" style={{ backgroundImage: `url(${h.img})`, backgroundSize: "auto 100%", backgroundPosition: "0 0" }} />}
                </span>
                <span className="flex-1 text-sm">{lang === "en" ? h.en : h.tr}</span>
                <span className="text-xs text-muted">{lang === "en" ? h.kindEn : h.kindTr}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
