import type { CSSProperties, ReactNode } from "react"
import { T } from "@/components/site/t"
import type { Sprite, Tx as TxT } from "@/lib/wiki/data"
import { cn } from "@/lib/utils"

/** Game text in both languages. */
export function Tx({ t }: { t: TxT | null | undefined }) {
  if (!t) return null
  return t.tr === t.en ? <>{t.tr}</> : <T tr={t.tr} en={t.en} />
}

/** Pixel sprite; animated when the sheet has several frames. `size` is the drawn height in px. */
export function SpriteView({ s, size, className, label }: { s: Sprite | null | undefined; size: number; className?: string; label?: string }) {
  if (!s) return <div style={{ width: size, height: size }} className={cn("rounded-lg bg-white/5", className)} />
  const w = Math.round((s.w / s.h) * size)
  if (s.frames <= 1) {
    return <img src={s.src} alt={label ?? ""} width={w} height={size} loading="lazy" className={cn("pixelated", className)} style={{ width: w, height: size }} />
  }
  const style = {
    width: w, height: size, backgroundImage: `url(${s.src})`, "--f": s.frames, animationDuration: `${0.15 * s.frames}s`,
  } as CSSProperties
  return <div role={label ? "img" : undefined} aria-label={label} className={cn("sprite shrink-0", className)} style={style} />
}

export function Stat({ label, value, accent }: { label: ReactNode; value: ReactNode; accent?: string }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2">
      <div className="text-[11px] uppercase tracking-wider text-muted">{label}</div>
      <div className="mt-0.5 font-mono text-[15px] tabular-nums" style={accent ? { color: accent } : undefined}>{value}</div>
    </div>
  )
}

export function Badge({ children, color, className }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium", className)}
      style={color ? { color, borderColor: `${color}55`, background: `${color}14` } : { borderColor: "rgb(255 255 255 / .1)", color: "rgb(244 241 238 / .75)" }}
    >
      {children}
    </span>
  )
}

export function Card({ id, children, className, style }: { id?: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <article id={id} style={style} className={cn("scroll-mt-28 rounded-3xl border border-white/[0.07] bg-card/80 p-5 target:border-crimson-soft/60 target:shadow-[0_0_0_1px_rgba(255,90,102,.35),0_20px_60px_-20px_rgba(229,50,63,.45)] md:p-6", className)}>
      {children}
    </article>
  )
}

export function Chip({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={cn("inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1.5 pr-3 text-xs text-foreground/85 transition-colors hover:border-crimson-soft/50 hover:text-foreground", className)}>
      {children}
    </a>
  )
}

export function H2({ id, children, sub }: { id?: string; children: ReactNode; sub?: ReactNode }) {
  return (
    <div id={id} className="mb-6 mt-14 scroll-mt-28 first:mt-0">
      <h2 className="font-semibold text-2xl tracking-[-0.03em] text-foreground md:text-[28px]">{children}</h2>
      {sub && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{sub}</p>}
    </div>
  )
}

/** Currency label with icon. */
export function Price({ currency, amount }: { currency: "free" | "moon" | "ruby"; amount: number }) {
  if (currency === "free") return <T tr="Başlangıçta açık" en="Unlocked from the start" />
  return (
    <span className="inline-flex items-center gap-1.5">
      {currency === "moon"
        ? <img src="/wiki/cn/icon_moon.png" alt="" width={16} height={16} className="pixelated size-4" />
        : <span aria-hidden className="inline-block size-3 rotate-45 rounded-[2px] bg-crimson shadow-[0_0_8px_rgba(229,50,63,.7)]" />}
      <span className="font-mono tabular-nums">{amount}</span>
      {currency === "moon" ? <T tr="Ay Taşı" en="Moonstones" /> : <T tr="Kan Yakutu" en="Blood Rubies" />}
    </span>
  )
}

export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`

const SEC = new Set(["cooldown", "delay", "pool_time", "slow_time", "burn_time", "bleed_time"])
const PCT = new Set(["slow"])
const MULT = new Set(["explode_mult", "elite_mult", "status_power"])

/** Formats one weapon stat; `bonus` adds a sign. Seconds get a TR/EN unit. */
export function StatValue({ k, v, bonus = false }: { k: string; v: number | boolean; bonus?: boolean }) {
  if (typeof v === "boolean") return <>{v ? "✓" : "–"}</>
  const sign = bonus && v > 0 ? "+" : ""
  const n = (x: number) => (Number.isInteger(x) ? String(x) : String(Math.round(x * 100) / 100))
  if (k === "arc") return <>{sign}{Math.round((v * 180) / Math.PI)}°</>
  if (SEC.has(k)) return <>{sign}{n(v)} <T tr="sn" en="s" /></>
  if (PCT.has(k)) return <T tr={`${sign}%${Math.round(v * 100)}`} en={`${sign}${Math.round(v * 100)}%`} />
  if (MULT.has(k)) return <>×{n(v)}</>
  return <>{sign}{n(v)}</>
}
