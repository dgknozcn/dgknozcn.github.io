import { ArrowRight, CloudFog, Crown, Lightbulb, Package, Skull, Sparkles, Swords } from "lucide-react"
import { T } from "@/components/site/t"
import {
  baseWeapons, bosses, charactersById, enemiesById, evolutions, hrefFor, mapEventsById, mapsById, monsters,
  passivesById, weaponStatsAt, weaponsById, wiki, type Enemy, type Tx as TxT, type Weapon,
} from "@/lib/wiki/data"
import { Badge, Card, Chip, H2, Price, SpriteView, Stat, StatValue, Tx, mmss } from "./ui"

const t = (tr: string, en: string): TxT => ({ tr, en })

/* ---------------- shared bits ---------------- */

const BEHAVIOR: Record<string, TxT> = {
  chase: t("Takipçi", "Chaser"), wobble: t("Dalgalı uçuş", "Erratic flyer"), dash: t("Atılır", "Dasher"),
  ranged: t("Uzaktan saldırır", "Ranged"), exploder: t("Patlar", "Exploder"), necro: t("Diriltici", "Reviver"),
  burrow: t("Toprak altı", "Burrower"), support: t("Destek", "Support"), laser: t("Lazer", "Laser"),
  statue: t("Heykel", "Statue"), eater: t("Kristal yiyici", "Crystal eater"), mirror: t("Ayna", "Mirror"),
  executioner: t("Ara boss", "Mini-boss"), boss: t("Boss", "Boss"),
}

function EnemyChip({ id, size = 22 }: { id: string; size?: number }) {
  const e = enemiesById[id]
  if (!e) return null
  return (
    <Chip href={hrefFor("enemy", id)}>
      <span className="flex size-6 items-center justify-center"><SpriteView s={e.sprite} size={size} /></span>
      <Tx t={e.name} />
    </Chip>
  )
}

function WeaponChip({ id }: { id: string }) {
  const w = weaponsById[id]
  if (!w) return null
  return <Chip href={hrefFor("weapon", id)}><SpriteView s={w.icon} size={20} /><Tx t={w.name} /></Chip>
}

function PassiveChip({ id }: { id: string }) {
  const p = passivesById[id]
  if (!p) return null
  return <Chip href={hrefFor("passive", id)}><SpriteView s={p.icon} size={20} /><Tx t={p.name} /></Chip>
}

function MapChip({ id }: { id: string }) {
  const m = mapsById[id]
  if (!m) return null
  return <Chip href={hrefFor("map", id)} className="pl-3"><Tx t={m.name} /></Chip>
}

function Tip({ t: tip }: { t: TxT | null }) {
  if (!tip) return null
  return (
    <p className="mt-3 flex gap-2 rounded-xl border border-amber-300/15 bg-amber-300/[0.04] px-3 py-2 text-sm leading-relaxed text-amber-100/85">
      <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-300/80" /><span><Tx t={tip} /></span>
    </p>
  )
}

/* ---------------- maps ---------------- */

function EventLine({ ev }: { ev: (typeof wiki.maps)[number]["events"][number] }) {
  const e = ev.enemy ? enemiesById[ev.enemy] : null
  const name = e ? <a href={hrefFor("enemy", e.id)} className="text-foreground hover:text-crimson-soft"><Tx t={e.name} /></a> : null
  let what
  switch (ev.type) {
    case "ring": what = <><T tr="Halka" en="Ring" />: {ev.count} × {name}</>; break
    case "swarm": what = <><T tr="Sürü" en="Swarm" />: {ev.count} × {name}</>; break
    case "elite": what = <><T tr="Elit" en="Elite" /> {name}</>; break
    case "miniboss": what = <><T tr="Ara boss" en="Mini-boss" />: {name}</>; break
    case "map": {
      const m = ev.event ? mapEventsById[ev.event] : null
      what = m ? <><T tr="Harita olayı" en="Map event" />: <a href="/crimson-night/wiki/mechanics#map-events" style={{ color: m.color }} className="hover:underline"><Tx t={m.name} /></a></> : ev.event
      break
    }
    default: what = ev.type
  }
  return (
    <li className="flex gap-3 py-1.5 text-sm">
      <span className="w-11 shrink-0 font-mono text-muted tabular-nums">{mmss(ev.time)}</span>
      <span className="text-foreground/85">{what}</span>
    </li>
  )
}

export function MapsSection() {
  return (
    <div className="space-y-8">
      {wiki.maps.map((m, i) => {
        const boss = enemiesById[m.boss]
        return (
          <Card key={m.id} id={m.id} className="overflow-hidden p-0 md:p-0">
            <div
              className="relative flex min-h-[190px] items-end justify-between gap-4 p-5 md:p-7"
              style={m.ground ? { backgroundImage: `linear-gradient(180deg, rgba(8,8,10,.25), rgba(8,8,10,.92)), url(${m.ground.src})`, backgroundSize: "auto, 192px", imageRendering: "pixelated" } : undefined}
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="font-mono">#{i + 1}</span>
                  <span className="flex gap-0.5" aria-label={`danger ${m.danger}`}>
                    {Array.from({ length: 3 }, (_, k) => <Skull key={k} className={k < m.danger ? "size-3.5 text-crimson-soft" : "size-3.5 text-white/15"} />)}
                  </span>
                </div>
                <h2 className="mt-2 font-semibold text-3xl tracking-[-0.03em] md:text-4xl"><Tx t={m.name} /></h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-foreground/75"><Tx t={m.desc} /></p>
              </div>
              {boss && (
                <a href={hrefFor("enemy", boss.id)} className="hidden shrink-0 flex-col items-center gap-1 sm:flex">
                  <SpriteView s={boss.sprite} size={112} label={boss.name.en} className="drop-shadow-[0_10px_25px_rgba(229,50,63,.45)]" />
                </a>
              )}
            </div>
            <div className="grid gap-6 border-t border-white/[0.06] p-5 md:grid-cols-[1fr_1.1fr] md:p-7">
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-2">
                  <Stat label={<T tr="Boss" en="Boss" />} value={<span className="font-sans text-sm"><Tx t={boss?.name} /></span>} />
                  <Stat label={<T tr="Boss zamanı" en="Boss at" />} value={mmss(m.bossTime)} />
                  <Stat label={<T tr="Açılma" en="Unlock" />} value={<span className="font-sans text-sm">{m.unlock ? <><T tr="Yen: " en="Beat: " /><Tx t={mapsById[m.unlock]?.name} /></> : <T tr="Başlangıçta açık" en="Open from start" />}</span>} />
                  <Stat label={<T tr="Engeller" en="Obstacles" />} value={m.obstacles || "–"} />
                </div>
                {m.fog && (
                  <p className="flex items-center gap-2 text-sm text-muted"><CloudFog className="size-4" /><T tr="Sis görüşü daraltır: düşmanları ancak yaklaşınca görürsün." en="Fog limits your sight: you only see enemies once they get close." /></p>
                )}
                <div>
                  <h3 className="mb-2 text-xs uppercase tracking-wider text-muted"><T tr="Görülen düşmanlar (çıkış sırasıyla)" en="Enemies seen (in order of arrival)" /></h3>
                  <div className="flex flex-wrap gap-1.5">{m.enemies.map((id) => <EnemyChip key={id} id={id} />)}</div>
                </div>
              </div>
              <div>
                <h3 className="mb-1 text-xs uppercase tracking-wider text-muted"><T tr="Olay akışı" en="Event timeline" /></h3>
                <ul className="divide-y divide-white/[0.05]">
                  {m.events.map((ev, k) => <EventLine key={k} ev={ev} />)}
                  <li className="flex gap-3 py-1.5 text-sm">
                    <span className="w-11 shrink-0 font-mono text-crimson-soft tabular-nums">{mmss(m.bossTime)}</span>
                    <span className="font-medium text-crimson-soft"><Tx t={boss?.name} /> <T tr="uyanır" en="awakens" /></span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}

/* ---------------- monsters & bosses ---------------- */

function EnemyStats({ e }: { e: Enemy }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      <Stat label={<T tr="Can" en="HP" />} value={e.health} accent="#ff7a85" />
      <Stat label={<T tr="Hız" en="Speed" />} value={e.speed} />
      <Stat label={<T tr="Hasar" en="Damage" />} value={e.damage} />
      <Stat label="XP" value={e.xp || "–"} />
    </div>
  )
}

function MonsterCard({ e }: { e: Enemy }) {
  const child = wiki.enemies.find((x) => x.parent === e.id)
  return (
    <Card id={e.id} className="flex flex-col">
      <div className="flex items-start gap-4">
        <div className="flex size-[84px] shrink-0 items-center justify-center rounded-2xl border border-white/[0.06] bg-[radial-gradient(circle_at_50%_60%,rgba(229,50,63,.12),transparent_70%)]">
          <SpriteView s={e.sprite} size={Math.min(72, (e.sprite?.h ?? 32) * 2)} label={e.name.en} />
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold tracking-tight"><Tx t={e.name} /></h3>
          <div className="mt-1.5 flex flex-wrap gap-1.5"><Badge><Tx t={BEHAVIOR[e.behavior] ?? t(e.behavior, e.behavior)} /></Badge></div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-foreground/80"><Tx t={e.about} /></p>
      {child && (
        <p className="mt-2 text-sm text-muted">
          <T tr="Bölününce:" en="Splits into:" /> <span className="text-foreground/85"><Tx t={child.name} /></span> · <T tr="Can" en="HP" /> {child.health} · <T tr="Hız" en="Speed" /> {child.speed}
        </p>
      )}
      <Tip t={e.tip} />
      {e.drop && <p className="mt-2 flex items-center gap-2 text-sm text-ember/90"><Package className="size-4" /><Tx t={e.drop} /></p>}
      <div className="mt-auto pt-4"><EnemyStats e={e} /></div>
      {e.maps.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{e.maps.map((m) => <MapChip key={m} id={m} />)}</div>}
    </Card>
  )
}

export function MonstersSection() {
  return (
    <>
      <p className="mb-6 text-sm text-muted">
        <T tr={`Elit düşmanlar normalin ${wiki.elite.health} katı can, ${wiki.elite.damage} katı hasar ve ${wiki.elite.xp} katı deneyim verir; ayrıca rastgele bir özellik taşır.`} en={`Elite enemies have ${wiki.elite.health}× health, ${wiki.elite.damage}× damage and give ${wiki.elite.xp}× XP, plus a random affix.`} />{" "}
        <a href="/crimson-night/wiki/mechanics#elites" className="text-crimson-soft hover:underline"><T tr="Elit özellikleri" en="Elite affixes" /></a>
      </p>
      <div className="grid gap-5 md:grid-cols-2">{monsters.map((e) => <MonsterCard key={e.id} e={e} />)}</div>
    </>
  )
}

export function BossesSection() {
  return (
    <div className="space-y-8">
      {bosses.map((e) => {
        const map = wiki.maps.find((m) => m.boss === e.id)
        return (
          <Card key={e.id} id={e.id} className="relative overflow-hidden">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-crimson/15 blur-3xl" />
            <div className="relative grid gap-6 md:grid-cols-[180px_1fr]">
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.06] bg-black/30 p-4">
                <SpriteView s={e.sprite} size={e.kind === "boss" ? 144 : 112} label={e.name.en} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge color={e.kind === "boss" ? "#ff5a66" : "#ff8a5c"}>
                    {e.kind === "boss" ? <><Crown className="size-3" /> <T tr="Boss" en="Boss" /></> : <><Swords className="size-3" /> <T tr="Ara boss" en="Mini-boss" /></>}
                  </Badge>
                  {map && <MapChip id={map.id} />}
                  {!map && e.maps.map((m) => <MapChip key={m} id={m} />)}
                </div>
                <h2 className="mt-3 font-semibold text-3xl tracking-[-0.03em] md:text-4xl"><Tx t={e.name} /></h2>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/80"><Tx t={e.about} /></p>
                <Tip t={e.tip} />
                {e.drop && <p className="mt-2 flex items-center gap-2 text-sm text-ember/90"><Package className="size-4" /><Tx t={e.drop} /></p>}
                <div className="mt-5"><EnemyStats e={e} /></div>
                {map && <p className="mt-3 text-sm text-muted"><T tr={`Turun ${mmss(map.bossTime)}. dakikasında uyanır.`} en={`Wakes up at ${mmss(map.bossTime)} into the run.`} /></p>}
                {e.id === "executioner" && <p className="mt-3 text-sm text-muted"><T tr="Terk Edilmiş Şato'da 2:30'da gelir; Sonsuz Mod'da da olaylar arasında belirir." en="Arrives at 2:30 in the Abandoned Castle, and shows up among Endless Mode events." /></p>}
              </div>
            </div>
            {e.phases && (
              <div className="relative mt-6">
                <h3 className="mb-3 text-xs uppercase tracking-wider text-muted"><T tr="Fazlar (kalan cana göre)" en="Phases (by remaining health)" /></h3>
                <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {e.phases.map((p, k) => (
                    <li key={k} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                      <div className="flex items-center justify-between text-xs text-muted"><span><T tr="Faz" en="Phase" /> {k + 1}</span><span className="font-mono"><T tr={`≤ %${Math.round(p.at * 100)}`} en={`≤ ${Math.round(p.at * 100)}%`} /></span></div>
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-crimson-soft" style={{ width: `${p.at * 100}%` }} /></div>
                      <div className="mt-2 font-medium"><Tx t={p.name} /></div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {e.summons && e.summons.length > 0 && (
              <div className="relative mt-5">
                <h3 className="mb-2 text-xs uppercase tracking-wider text-muted"><T tr="Çağırdığı yardımcılar" en="Summons" /></h3>
                <div className="flex flex-wrap gap-1.5">{e.summons.map((id) => <EnemyChip key={id} id={id} />)}</div>
              </div>
            )}
          </Card>
        )
      })}
    </div>
  )
}

/* ---------------- characters ---------------- */

export function CharactersSection() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {wiki.characters.map((c) => {
        const w = weaponsById[c.weapon]
        return (
          <Card key={c.id} id={c.id} className="flex flex-col">
            <div className="flex items-center gap-4">
              <div className="relative flex size-[88px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-black/40">
                <SpriteView s={c.portrait} size={80} label={c.name.en} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-semibold tracking-tight"><Tx t={c.name} /></h3>
                <p className="mt-1 text-sm text-muted"><Tx t={c.desc} /></p>
              </div>
              <SpriteView s={c.sprite} size={56} className="hidden sm:block" />
            </div>
            <div className="mt-4 rounded-2xl border border-crimson-soft/20 bg-crimson/[0.06] p-3.5">
              <div className="flex items-center gap-2 text-sm font-medium text-crimson-soft"><Sparkles className="size-4" /><Tx t={c.ability.name} /></div>
              <p className="mt-1 text-sm leading-relaxed text-foreground/80"><Tx t={c.ability.desc} /></p>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <Stat label={<T tr="Can" en="HP" />} value={c.stats.max_health} accent="#ff7a85" />
              <Stat label={<T tr="Hız" en="Speed" />} value={c.stats.move_speed} />
              {c.stats.armor ? <Stat label={<T tr="Zırh" en="Armor" />} value={c.stats.armor} />
                : c.stats.regen ? <Stat label={<T tr="Yenilenme" en="Regen" />} value={`${c.stats.regen}/s`} />
                : <Stat label={<T tr="Zırh" en="Armor" />} value="–" />}
            </div>
            {c.stats.cooldown_mult && <p className="mt-2 text-xs text-muted"><T tr={`Saldırı bekleme süreleri ×${c.stats.cooldown_mult}`} en={`Weapon cooldowns ×${c.stats.cooldown_mult}`} /></p>}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4 text-sm">
              <span className="flex items-center gap-2 text-muted"><T tr="Başlangıç silahı" en="Starting weapon" /> {w && <WeaponChip id={w.id} />}</span>
              <span className="text-foreground/80"><Price currency={c.unlock.currency} amount={c.unlock.amount} /></span>
            </div>
            {c.costumes.length > 0 && (
              <p className="mt-3 text-xs text-muted"><T tr="Kostümler: " en="Costumes: " />{c.costumes.map((k, i) => <span key={k.id}>{i > 0 && ", "}<Tx t={k.name} /></span>)}</p>
            )}
          </Card>
        )
      })}
    </div>
  )
}

/* ---------------- weapons ---------------- */

const CLASS: Record<string, TxT> = {
  projectile: t("Mermi", "Projectile"), melee: t("Yakın dövüş", "Melee"), aura: t("Aura", "Aura"), chain: t("Zincir", "Chain"),
  shockwave: t("Şok dalgası", "Shockwave"), burst: t("Seri atış", "Burst"), mark: t("İşaret", "Mark"), wave: t("Yer dalgası", "Ground wave"),
  pool: t("Göl", "Pool"), orbit: t("Yörünge", "Orbit"), boomerang: t("Bumerang", "Boomerang"), cone: t("Koni", "Cone"), whip: t("Kırbaç", "Whip"),
}

function StatGrid({ stats }: { stats: Record<string, number | boolean> }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-3">
      {Object.entries(stats).map(([k, v]) => (
        <div key={k} className="flex justify-between gap-2 border-b border-white/[0.04] py-1">
          <dt className="text-muted"><Tx t={wiki.statNames[k] ?? t(k, k)} /></dt>
          <dd className="font-mono tabular-nums"><StatValue k={k} v={v} /></dd>
        </div>
      ))}
    </dl>
  )
}

function WeaponCard({ w }: { w: Weapon }) {
  const evo = w.evolvesTo ? weaponsById[w.evolvesTo] : null
  const max = weaponStatsAt(w, wiki.weaponMaxLevel)
  return (
    <Card id={w.id}>
      <div className="flex items-start gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.03]"><SpriteView s={w.icon} size={44} label={w.name.en} /></div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold tracking-tight"><Tx t={w.name} /></h3>
            <Badge><Tx t={CLASS[w.class] ?? t(w.class, w.class)} /></Badge>
          </div>
          <p className="mt-1 text-sm text-foreground/75"><Tx t={w.desc} /></p>
          {w.starterOf && <p className="mt-1.5 text-xs text-muted"><T tr="Başlangıç silahı: " en="Starting weapon of " /><a className="text-foreground/80 hover:text-crimson-soft" href={hrefFor("character", w.starterOf)}><Tx t={charactersById[w.starterOf]?.name} /></a></p>}
        </div>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div>
          <h4 className="mb-1 text-xs uppercase tracking-wider text-muted"><T tr="Seviye 1" en="Level 1" /></h4>
          <StatGrid stats={w.base} />
        </div>
        <div>
          <h4 className="mb-2 text-xs uppercase tracking-wider text-muted"><T tr="Seviye atlayınca" en="On level up" /></h4>
          <ol className="space-y-1 text-sm">
            {w.levels.map((l) => (
              <li key={l.level} className="flex gap-3">
                <span className="w-9 shrink-0 font-mono text-muted"><T tr={`Sv${l.level}`} en={`Lv${l.level}`} /></span>
                <span className="text-foreground/85">
                  {Object.entries(l.bonus).map(([k, v], i) => <span key={k}>{i > 0 && ", "}<Tx t={wiki.statNames[k] ?? t(k, k)} /> <span className="font-mono"><StatValue k={k} v={v} bonus /></span></span>)}
                </span>
              </li>
            ))}
          </ol>
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-muted hover:text-foreground"><T tr={`Seviye ${wiki.weaponMaxLevel} değerleri`} en={`Level ${wiki.weaponMaxLevel} values`} /></summary>
            <div className="mt-2"><StatGrid stats={max} /></div>
          </details>
        </div>
      </div>
      {evo && (
        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.06] bg-gradient-to-r from-crimson/[0.08] to-transparent p-3 text-sm">
          <span className="text-muted"><T tr="Evrim:" en="Evolution:" /></span>
          <span className="font-mono text-xs text-foreground/70"><T tr={`Sv ${wiki.weaponMaxLevel}`} en={`Lv ${wiki.weaponMaxLevel}`} /></span>
          <span className="text-muted">+</span>
          {w.needsPassive && <PassiveChip id={w.needsPassive} />}
          <ArrowRight className="size-4 text-crimson-soft" />
          <WeaponChip id={evo.id} />
        </div>
      )}
    </Card>
  )
}

function EvolutionCard({ w }: { w: Weapon }) {
  const from = w.from ? weaponsById[w.from] : null
  return (
    <Card id={w.id} className="border-crimson-soft/15 bg-gradient-to-b from-crimson/[0.07] to-card/80">
      <div className="flex items-start gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-crimson-soft/25 bg-crimson/10 shadow-[0_0_30px_-8px_rgba(229,50,63,.6)]"><SpriteView s={w.icon} size={44} label={w.name.en} /></div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold tracking-tight"><Tx t={w.name} /></h3>
            <Badge color="#ff5a66"><Sparkles className="size-3" /><T tr="Evrim" en="Evolution" /></Badge>
          </div>
          <p className="mt-1 text-sm text-foreground/75"><Tx t={w.desc} /></p>
          {from && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <WeaponChip id={from.id} /> + {from.needsPassive && <PassiveChip id={from.needsPassive} />}
            </div>
          )}
        </div>
      </div>
      <div className="mt-4"><StatGrid stats={w.base} /></div>
    </Card>
  )
}

export function WeaponsSection() {
  return (
    <>
      <H2 id="how-evolve" sub={<T tr={`Bir silah Seviye ${wiki.weaponMaxLevel}'ya ulaştığında ve tarifteki pasif sende varsa, seviye kartlarında ya da sandıkta evrim seçeneği çıkar. Evrimler kart havuzunda yeni silah olarak görünmez.`} en={`When a weapon reaches Level ${wiki.weaponMaxLevel} and you own the passive in its recipe, an evolution shows up on a level-up card or in a chest. Evolutions never appear as new weapons in the card pool.`} />}>
        <T tr="Evrim tarifleri" en="Evolution recipes" />
      </H2>
      <div className="mb-4 overflow-hidden rounded-2xl border border-white/[0.07]">
        <table className="w-full text-sm">
          <thead className="bg-white/[0.03] text-left text-xs uppercase tracking-wider text-muted">
            <tr><th className="px-3 py-2 font-medium"><T tr="Silah" en="Weapon" /></th><th className="px-3 py-2 font-medium"><T tr="Pasif" en="Passive" /></th><th className="px-3 py-2 font-medium"><T tr="Evrim" en="Evolution" /></th></tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {baseWeapons.filter((w) => w.evolvesTo).map((w) => (
              <tr key={w.id}>
                <td className="px-3 py-2"><WeaponChip id={w.id} /></td>
                <td className="px-3 py-2">{w.needsPassive && <PassiveChip id={w.needsPassive} />}</td>
                <td className="px-3 py-2">{w.evolvesTo && <WeaponChip id={w.evolvesTo} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {baseWeapons.some((w) => !w.evolvesTo) && (
        <p className="text-sm text-muted">
          <T tr="Evrimi henüz olmayan silahlar: " en="Weapons with no evolution yet: " />
          {baseWeapons.filter((w) => !w.evolvesTo).map((w, i) => <span key={w.id}>{i > 0 && ", "}<a href={`#${w.id}`} className="text-foreground/80 hover:text-crimson-soft"><Tx t={w.name} /></a></span>)}
        </p>
      )}
      <H2 id="weapons"><T tr="Silahlar" en="Weapons" /></H2>
      <div className="space-y-5">{baseWeapons.map((w) => <WeaponCard key={w.id} w={w} />)}</div>
      <H2 id="evolutions"><T tr="Evrimler" en="Evolutions" /></H2>
      <div className="grid gap-5 md:grid-cols-2">{evolutions.map((w) => <EvolutionCard key={w.id} w={w} />)}</div>
    </>
  )
}

/* ---------------- passives & relics ---------------- */

export function PassivesSection() {
  return (
    <>
      <p className="mb-6 text-sm text-muted"><T tr={`Pasifler seviye atlarken kartlardan seçilir ve en çok Seviye ${wiki.passiveMaxLevel}'e çıkar. Bazıları bir silahın evrimi için gereklidir.`} en={`Passives are picked from level-up cards and go up to Level ${wiki.passiveMaxLevel}. Some are needed to evolve a weapon.`} /></p>
      <div className="grid gap-4 sm:grid-cols-2">
        {wiki.passives.map((p) => (
          <Card key={p.id} id={p.id} className="p-4 md:p-5">
            <div className="flex items-start gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03]"><SpriteView s={p.icon} size={32} label={p.name.en} /></div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold"><Tx t={p.name} /></h3><Badge><Tx t={p.category} /></Badge></div>
                <p className="mt-1 text-sm text-foreground/80"><Tx t={p.desc} /> <span className="text-muted"><T tr="(seviye başına)" en="(per level)" /></span></p>
              </div>
            </div>
            {p.evolves.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-muted">
                <T tr="Evrim için:" en="Evolves:" />
                {p.evolves.map((id) => { const w = weaponsById[id]; return w?.evolvesTo ? <span key={id} className="inline-flex items-center gap-1"><WeaponChip id={id} /><ArrowRight className="size-3" /><WeaponChip id={w.evolvesTo} /></span> : null })}
              </div>
            )}
          </Card>
        ))}
      </div>
    </>
  )
}

export function RelicsSection() {
  return (
    <>
      <div className="mb-8 grid gap-3 text-sm text-foreground/80 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
          <h3 className="mb-1 font-medium"><T tr="Nereden çıkar?" en="Where do they drop?" /></h3>
          <p className="text-muted"><T tr="Sandıklardan (nadir %30, destansı %60, efsanevi %100), elit düşmanlardan (%12), Sonsuz Mod boss'larından ve Kanlı Tutulma'dan." en="From chests (rare 30%, epic 60%, legendary 100%), elite enemies (12%), Endless Mode bosses and the Blood Eclipse." /></p>
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
          <h3 className="mb-1 font-medium"><T tr="Nasıl çalışır?" en="How do they work?" /></h3>
          <p className="text-muted"><T tr="Relik bulununca iki seçenekten birini alırsın ya da geçersin. 2 yuvayla başlarsın; yuvalar doluysa relik düşmez. Tur bitince sıfırlanır." en="When you find one you pick one of two options or skip. You start with 2 slots; when they are full no relic drops. They reset when the run ends." /></p>
        </div>
      </div>
      {Object.entries(wiki.rarities).map(([rid, r]) => (
        <section key={rid} className="mb-10">
          <h2 className="mb-4 flex items-center gap-2 font-semibold tracking-[-0.03em] text-2xl" style={{ color: r.color }}><Tx t={r.name} /></h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {wiki.relics.filter((x) => x.rarity === rid).map((x) => (
              <Card key={x.id} id={x.id} className="p-4 md:p-5" style={{ borderColor: `${r.color}30` }}>
                <div className="flex items-start gap-3">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border" style={{ borderColor: `${r.color}40`, background: `${r.color}12`, boxShadow: `0 0 24px -8px ${r.color}` }}>
                    <SpriteView s={x.icon} size={36} label={x.name.en} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold"><Tx t={x.name} /></h3><Badge color={r.color}><Tx t={x.category} /></Badge></div>
                    <p className="mt-1 text-sm text-foreground/85"><Tx t={x.desc} /></p>
                    {x.drawback && <p className="mt-1 text-sm text-crimson-soft/90"><Tx t={x.drawback} /></p>}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

/* ---------------- modes ---------------- */

export function ModesSection() {
  return (
    <div className="space-y-6">
      {wiki.modes.map((m) => (
        <Card key={m.id} id={m.id}>
          <div className="flex items-start gap-4">
            {m.icon && <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.03]"><img src={`/wiki/cn/${m.icon}.png`} alt="" width={36} height={36} className="pixelated size-9" /></div>}
            <div>
              <h2 className="font-semibold text-3xl tracking-[-0.03em]"><Tx t={m.name} /></h2>
              <p className="mt-1 text-foreground/75"><Tx t={m.tagline} /></p>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-foreground/85">
            {m.points.map((p, i) => <li key={i} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-crimson-soft" /><span><Tx t={p} /></span></li>)}
          </ul>
          {m.showDifficulties && (
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.07]">
              <table className="w-full text-sm">
                <thead className="bg-white/[0.03] text-left text-xs uppercase tracking-wider text-muted">
                  <tr><th className="px-3 py-2 font-medium"><T tr="Zorluk" en="Difficulty" /></th><th className="px-3 py-2 font-medium"><T tr="Düşman canı" en="Enemy HP" /></th><th className="px-3 py-2 font-medium"><T tr="Hasar" en="Damage" /></th><th className="px-3 py-2 font-medium"><T tr="Yoğunluk" en="Spawns" /></th><th className="px-3 py-2 font-medium"><T tr="Ödül" en="Rewards" /></th></tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05] font-mono tabular-nums">
                  {wiki.difficulties.map((d) => (
                    <tr key={d.id}><td className="px-3 py-2 font-sans font-medium"><Tx t={d.name} /></td><td className="px-3 py-2">×{d.hp}</td><td className="px-3 py-2">×{d.damage}</td><td className="px-3 py-2">×{d.spawn}</td><td className="px-3 py-2">×{d.reward}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {m.dailyMods && (
            <div className="mt-5">
              <h3 className="mb-2 text-xs uppercase tracking-wider text-muted"><T tr="Olası değiştiriciler (her gün 2 tanesi)" en="Possible modifiers (2 each day)" /></h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {wiki.dailyMods.map((d) => (
                  <div key={d.id} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-sm">
                    <span className="font-medium text-[#c9a7ff]"><Tx t={d.name} /></span> <span className="text-muted">· <Tx t={d.desc} /></span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}

/* ---------------- progression ---------------- */

export function ProgressionSection() {
  return (
    <>
      <H2 id="upgrades" sub={<T tr="Ay Taşı ile satın alınır, tüm karakterlere ve turlara kalıcı olarak etki eder." en="Bought with Moonstones; they permanently affect every hero and every run." />}>
        <T tr="Genel gelişim" en="Permanent upgrades" />
      </H2>
      <div className="grid gap-3 sm:grid-cols-2">
        {wiki.meta.map((m) => (
          <div key={m.id} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-card/80 p-4">
            <SpriteView s={m.icon} size={40} label={m.name.en} />
            <div className="min-w-0 flex-1">
              <div className="font-medium"><Tx t={m.name} /> <span className="text-xs text-muted">· <T tr={`${m.cost.length} seviye`} en={`${m.cost.length} levels`} /></span></div>
              <div className="text-sm text-muted"><Tx t={m.desc} /></div>
              <div className="mt-1 flex flex-wrap items-center gap-1 font-mono text-[11px] text-foreground/60">
                <img src="/wiki/cn/icon_moon.png" alt="" width={12} height={12} className="pixelated size-3" />{m.cost.join(" · ")}
              </div>
            </div>
          </div>
        ))}
      </div>

      <H2 id="skill-tree" sub={<T tr="Her karakterin kendi ağacı vardır ve yalnızca o karakterle oynanan turlara etki eder. Puanlar o karakterle oynayarak kazanılan Ustalık seviyelerinden gelir; sıfırlamak ücretsizdir. Bir dalda ilerlemek için önceki düğümde en az 1 puan gerekir." en="Each hero has their own tree, affecting only runs with that hero. Points come from Mastery levels earned by playing that hero; resetting is free. To go deeper in a branch you need at least 1 point in the previous node." />}>
        <T tr="Yetenek ağacı" en="Skill tree" />
      </H2>
      <div className="grid gap-4 md:grid-cols-3">
        {wiki.skillTree.map((b) => (
          <div key={b.id} className="rounded-2xl border bg-card/80 p-4" style={{ borderColor: `${b.color}35` }}>
            <h3 className="font-semibold tracking-[-0.03em] text-xl" style={{ color: b.color }}><Tx t={b.name} /></h3>
            <ol className="mt-3 space-y-2">
              {b.nodes.map((n, i) => (
                <li key={n.id} className="relative rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <div className="flex items-center justify-between gap-2"><span className="font-medium"><Tx t={n.name} /></span><span className="font-mono text-[11px] text-muted">{i + 1} · max {n.max}</span></div>
                  <div className="mt-0.5 text-sm text-muted"><Tx t={n.desc} /></div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </>
  )
}

/* ---------------- mechanics ---------------- */

export function MechanicsSection() {
  return (
    <>
      <H2 id="curse" sub={<T tr="Tur boyunca %0'dan %100'e yükselen tehlike göstergesi. Haritadaki Lanetli Nesneler'e dokunmak laneti artırır ama Ay Taşı verir. %100'de Kanlı Tutulma gelir: özel bir dalga ve efsanevi sandık; ardından lanet biraz düşer ve yeniden yükselir." en="A danger meter that climbs from 0% to 100% during a run. Touching Cursed Objects on the map raises it but gives Moonstones. At 100% the Blood Eclipse hits: a special wave and a legendary chest; then the curse drops a bit and starts climbing again." />}>
        <T tr="Kızıl Ay Laneti" en="Blood Moon Curse" />
      </H2>
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-card/80 p-5">
        <div className="mb-5 h-2 rounded-full" style={{ background: `linear-gradient(90deg, ${wiki.curse.map((c) => `${c.color} ${c.at}%`).join(", ")})` }} />
        <ol className="grid gap-3 sm:grid-cols-5">
          {wiki.curse.map((c, i) => (
            <li key={i}>
              <div className="font-mono text-xs text-muted"><T tr={`%${c.at}`} en={`${c.at}%`} /></div>
              <div className="mt-1 font-medium" style={{ color: c.color }}><Tx t={c.name} /></div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted"><T tr="Her aşamada yeni düşmanlar biraz daha hızlı gelir ve elit olma şansları artar. Lanetli Alanlar aşamasında yerde hasar veren alanlar açılır." en="Each stage makes new enemies a bit faster and more likely to be elite. In the Cursed Grounds stage, damaging zones open on the ground." /></p>
      </div>

      <H2 id="map-events" sub={<T tr="Haritalarda belirli anlarda tetiklenen, riskle ödülü birleştiren olaylar." en="Events that trigger at set moments on the maps, mixing risk with reward." />}>
        <T tr="Harita olayları" en="Map events" />
      </H2>
      <div className="grid gap-3 md:grid-cols-3">
        {wiki.mapEvents.map((e) => (
          <div key={e.id} id={e.id} className="scroll-mt-28 rounded-2xl border bg-card/80 p-4" style={{ borderColor: `${e.color}40` }}>
            <div className="flex items-center justify-between"><h3 className="font-semibold" style={{ color: e.color }}><Tx t={e.name} /></h3><span className="font-mono text-xs text-muted">{e.time} <T tr="sn" en="s" /></span></div>
            <p className="mt-1 text-sm text-foreground/80"><Tx t={e.desc} /></p>
          </div>
        ))}
      </div>

      <H2 id="elites" sub={<T tr={`Elit düşmanlar ${wiki.elite.scale} kat büyüktür, ${wiki.elite.health} kat can ve ${wiki.elite.damage} kat hasarla gelir. Her birine rastgele bir özellik verilir; dış halkasının rengi hangisi olduğunu gösterir.`} en={`Elite enemies are ${wiki.elite.scale}× larger, with ${wiki.elite.health}× health and ${wiki.elite.damage}× damage. Each gets a random affix; the colour of its outer ring tells you which.`} />}>
        <T tr="Elitler" en="Elites" />
      </H2>
      <div className="flex flex-wrap gap-2">
        {wiki.eliteAffixes.map((a) => {
          const desc: Record<string, TxT> = {
            swift: t("%40 daha hızlı", "40% faster"), armored: t("%40 daha az hasar alır", "takes 40% less damage"),
            volatile: t("ölünce patlar", "explodes on death"), summoner: t("gölgeler çağırır", "summons shadows"),
            vampiric: t("vurdukça iyileşir", "heals when it hits"),
          }
          return (
            <span key={a.id} className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm" style={{ borderColor: `${a.color}55` }}>
              <span className="size-3 rounded-full border-2" style={{ borderColor: a.color }} />
              <span style={{ color: a.color }}><Tx t={a.name} /></span>
              {desc[a.id] && <span className="text-muted"><Tx t={desc[a.id]} /></span>}
            </span>
          )
        })}
      </div>

      <H2 id="chests"><T tr="Sandıklar" en="Chests" /></H2>
      <div className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-card/80 p-5">
        <SpriteView s={wiki.chest} size={48} />
        <p className="text-sm leading-relaxed text-foreground/80">
          <T tr="Sandıklar tur boyunca aralıklarla haritada belirir; ekranın kenarındaki altın ok yönünü gösterir. Beş nadirliği vardır: Sıradan, Nadir Olmayan, Nadir, Destansı ve Efsanevi. Silah ya da pasif seviyesi ve Ay Taşı verirler; hazır bir evrimin varsa sandık onu garanti eder. Nadir ve üstü sandıklardan relik de çıkabilir. Kanlı Tutulma her zaman efsanevi sandık bırakır." en="Chests appear on the map at intervals during a run; a gold arrow at the screen edge points the way. There are five rarities: Common, Uncommon, Rare, Epic and Legendary. They give weapon or passive levels and Moonstones, and if an evolution is ready the chest guarantees it. Rare and better chests can also hold a relic. The Blood Eclipse always leaves a legendary chest." />
        </p>
      </div>
    </>
  )
}

/* ---------------- tocs ---------------- */

export const tocs: Record<string, { id: string; label: React.ReactNode }[]> = {
  maps: wiki.maps.map((m) => ({ id: m.id, label: <Tx t={m.name} /> })),
  monsters: monsters.map((e) => ({ id: e.id, label: <Tx t={e.name} /> })),
  bosses: bosses.map((e) => ({ id: e.id, label: <Tx t={e.name} /> })),
  characters: wiki.characters.map((c) => ({ id: c.id, label: <Tx t={c.name} /> })),
  weapons: [
    { id: "how-evolve", label: <T tr="Evrim tarifleri" en="Evolution recipes" /> },
    { id: "weapons", label: <T tr="Silahlar" en="Weapons" /> },
    ...baseWeapons.map((w) => ({ id: w.id, label: <span className="pl-3"><Tx t={w.name} /></span> })),
    { id: "evolutions", label: <T tr="Evrimler" en="Evolutions" /> },
  ],
  passives: wiki.passives.map((p) => ({ id: p.id, label: <Tx t={p.name} /> })),
  relics: wiki.relics.map((r) => ({ id: r.id, label: <Tx t={r.name} /> })),
  modes: wiki.modes.map((m) => ({ id: m.id, label: <Tx t={m.name} /> })),
  progression: [
    { id: "upgrades", label: <T tr="Genel gelişim" en="Permanent upgrades" /> },
    { id: "skill-tree", label: <T tr="Yetenek ağacı" en="Skill tree" /> },
  ],
  mechanics: [
    { id: "curse", label: <T tr="Kızıl Ay Laneti" en="Blood Moon Curse" /> },
    { id: "map-events", label: <T tr="Harita olayları" en="Map events" /> },
    { id: "elites", label: <T tr="Elitler" en="Elites" /> },
    { id: "chests", label: <T tr="Sandıklar" en="Chests" /> },
  ],
}

