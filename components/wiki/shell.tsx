import type { ReactNode } from "react"
import { ChevronRight } from "lucide-react"
import { Footer } from "@/components/site/footer"
import { Navbar } from "@/components/site/navbar"
import { T } from "@/components/site/t"
import { sections, wiki, type SectionId } from "@/lib/wiki/data"
import { cn } from "@/lib/utils"
import { Tx } from "./ui"

export const WIKI = "/crimson-night/wiki"

export function WikiShell({ active, title, intro, children, toc }: {
  active?: SectionId; title: ReactNode; intro?: ReactNode; children: ReactNode
  toc?: { id: string; label: ReactNode }[]
}) {
  return (
    <>
      <Navbar />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(229,50,63,.18),transparent_70%)]" />
      <main className="mx-auto max-w-6xl px-5 pb-28 pt-32 md:px-6 md:pt-36">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-xs text-muted">
          <a href="/#crimson-night" className="hover:text-foreground">Crimson Night</a>
          <ChevronRight className="size-3.5 opacity-60" />
          <a href={WIKI} className="hover:text-foreground">Wiki</a>
          {active && (<><ChevronRight className="size-3.5 opacity-60" /><span className="text-foreground/80"><Tx t={sections.find((s) => s.id === active)?.title} /></span></>)}
        </nav>
        <header className="mb-10 max-w-3xl">
          <h1 className="font-semibold text-4xl leading-tight tracking-[-0.03em] md:text-5xl">{title}</h1>
          {intro && <p className="mt-4 text-pretty text-[17px] leading-relaxed text-muted">{intro}</p>}
        </header>

        {/* mobile section switcher */}
        <div className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 lg:hidden [scrollbar-width:none]">
          {sections.map((s) => (
            <a key={s.id} href={`${WIKI}/${s.id}`} className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-sm", s.id === active ? "border-crimson-soft/60 bg-crimson/15 text-foreground" : "border-white/10 text-muted")}>
              <Tx t={s.title} />
            </a>
          ))}
        </div>

        <div className="grid gap-10 lg:grid-cols-[210px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              <ul className="space-y-0.5">
                <li>
                  <a href={WIKI} className={cn("block rounded-lg px-3 py-1.5 text-sm", !active ? "bg-white/[0.06] text-foreground" : "text-muted hover:text-foreground")}>
                    <T tr="Wiki ana sayfa" en="Wiki home" />
                  </a>
                </li>
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`${WIKI}/${s.id}`} className={cn("flex items-center justify-between rounded-lg px-3 py-1.5 text-sm", s.id === active ? "bg-crimson/15 text-foreground" : "text-muted hover:text-foreground")}>
                      <Tx t={s.title} />
                      {s.count !== undefined && <span className="font-mono text-[11px] opacity-60">{s.count}</span>}
                    </a>
                  </li>
                ))}
              </ul>
              {toc && toc.length > 0 && (
                <div>
                  <div className="mb-2 px-3 text-[11px] uppercase tracking-wider text-muted/70"><T tr="Bu sayfada" en="On this page" /></div>
                  <ul className="max-h-[45vh] space-y-0.5 overflow-y-auto pr-1">
                    {toc.map((t) => (
                      <li key={t.id}><a href={`#${t.id}`} className="block truncate rounded-md px-3 py-1 text-[13px] text-muted hover:text-foreground">{t.label}</a></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
          <div className="min-w-0">{children}</div>
        </div>

        <p className="mt-20 border-t border-white/[0.06] pt-6 text-xs leading-relaxed text-muted/80">
          <T
            tr={<>Bu wiki doğrudan oyunun verisinden üretilir. Değerler oyunun güncel sürümüne göredir ve güncellemelerle değişebilir{wiki.sourceCommit ? <> (kaynak: <code className="font-mono">{wiki.sourceCommit}</code>)</> : null}.</>}
            en={<>This wiki is generated straight from the game's data. Values match the current version and may change with updates{wiki.sourceCommit ? <> (source: <code className="font-mono">{wiki.sourceCommit}</code>)</> : null}.</>}
          />
        </p>
      </main>
      <Footer />
    </>
  )
}
