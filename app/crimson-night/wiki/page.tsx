import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { T } from "@/components/site/t"
import { WIKI, WikiShell } from "@/components/wiki/shell"
import { WikiSearch, type SearchItem } from "@/components/wiki/search"
import { SpriteView, Tx } from "@/components/wiki/ui"
import {
  bosses, enemiesById, hrefFor, monsters, sections, weaponsById, wiki, type SectionId, type Sprite,
} from "@/lib/wiki/data"

export const metadata: Metadata = {
  title: "Crimson Night: Blood Moon Wiki · Ozars Studio",
  description: "Crimson Night: Blood Moon wiki: maps, monsters, bosses, heroes, weapons and evolutions, relics, game modes. Haritalar, canavarlar, bosslar, karakterler, silahlar, relikler.",
  alternates: { canonical: "/crimson-night/wiki" },
  openGraph: { title: "Crimson Night: Blood Moon Wiki", url: "https://ozarsstudio.com/crimson-night/wiki", images: ["/img/og-card.jpg"] },
}

const cover: Record<SectionId, Sprite | null | undefined> = {
  maps: wiki.maps[0]?.ground ? null : null,
  monsters: enemiesById.werewolf?.sprite,
  bosses: enemiesById.blood_countess?.sprite,
  characters: wiki.characters.find((c) => c.id === "lycan")?.sprite,
  weapons: weaponsById.wheel_of_fate?.icon,
  passives: wiki.passives.find((p) => p.id === "spirit_shield")?.icon,
  relics: wiki.relics.find((r) => r.id === "crimson_heart")?.icon,
  modes: wiki.meta.find((m) => m.id === "revival")?.icon,
  progression: wiki.meta.find((m) => m.id === "might")?.icon,
  mechanics: wiki.chest,
}

function searchItems(): SearchItem[] {
  const k = (tr: string, en: string) => ({ kindTr: tr, kindEn: en })
  return [
    ...wiki.maps.map((m) => ({ href: hrefFor("map", m.id), ...m.name, ...k("Harita", "Map"), img: undefined })),
    ...monsters.map((e) => ({ href: hrefFor("enemy", e.id), ...e.name, ...k("Canavar", "Monster"), img: e.sprite?.src })),
    ...bosses.map((e) => ({ href: hrefFor("enemy", e.id), ...e.name, ...k("Boss", "Boss"), img: e.sprite?.src })),
    ...wiki.characters.map((c) => ({ href: hrefFor("character", c.id), ...c.name, ...k("Karakter", "Hero"), img: c.portrait?.src })),
    ...wiki.weapons.map((w) => ({ href: hrefFor("weapon", w.id), ...w.name, ...(w.evolution ? k("Evrim", "Evolution") : k("Silah", "Weapon")), img: w.icon?.src })),
    ...wiki.passives.map((p) => ({ href: hrefFor("passive", p.id), ...p.name, ...k("Pasif", "Passive"), img: p.icon?.src })),
    ...wiki.relics.map((r) => ({ href: hrefFor("relic", r.id), ...r.name, ...k("Relik", "Relic"), img: r.icon?.src })),
    ...wiki.modes.map((m) => ({ href: `${WIKI}/modes#${m.id}`, ...m.name, ...k("Mod", "Mode"), img: undefined })),
  ]
}

export default function WikiHome() {
  const castle = wiki.maps[wiki.maps.length - 1]
  return (
    <WikiShell
      title={<>Crimson Night <span className="text-crimson-soft">Wiki</span></>}
      intro={<T tr="Kızıl Ay altında hayatta kalmak için bilmen gereken her şey: haritalar, canavarlar, bosslar, karakterler, silah evrimleri ve relikler. Tüm değerler doğrudan oyunun verisinden gelir." en="Everything you need to survive under the Blood Moon: maps, monsters, bosses, heroes, weapon evolutions and relics. Every value comes straight from the game's data." />}
    >
      <div className="mb-10 max-w-2xl"><WikiSearch items={searchItems()} /></div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`${WIKI}/${s.id}`}
            className="group relative flex min-h-[150px] flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.07] bg-card/80 p-5 transition-colors hover:border-crimson-soft/40"
            style={s.id === "maps" && castle?.ground ? { backgroundImage: `linear-gradient(120deg, rgba(15,15,18,.97) 35%, rgba(15,15,18,.6)), url(${castle.ground.src})`, backgroundSize: "auto, 160px", imageRendering: "pixelated" } : undefined}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-2xl tracking-[-0.03em]"><Tx t={s.title} /></h2>
                <p className="mt-1 text-sm text-muted"><Tx t={s.blurb} /></p>
              </div>
              {cover[s.id] && <SpriteView s={cover[s.id]} size={cover[s.id]!.h >= 64 ? 72 : 48} className="opacity-90 transition-transform group-hover:scale-110" />}
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              {s.count !== undefined ? <span className="font-mono text-foreground/60">{s.count}</span> : <span />}
              <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-crimson-soft" />
            </div>
          </a>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="mb-5 font-semibold text-2xl tracking-[-0.03em]"><T tr="Yeni başlayanlar için" en="New to the night?" /></h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            [<T key="a" tr="Hareket et, gerisini silahlar yapar" en="Move, your weapons do the rest" />, <T key="b" tr="Ekranın altında sürükleyerek yürürsün; silahlar en yakın düşmana kendiliğinden saldırır. Düşen deneyim kristallerini topla." en="Drag at the bottom of the screen to walk; your weapons auto-target the closest enemy. Collect the XP crystals they drop." />],
            [<T key="a" tr="Kartlarla yapını kur" en="Build with cards" />, <T key="b" tr={`Her seviyede yeni silah ya da pasif seç. Silahı Seviye ${wiki.weaponMaxLevel}'ya çıkar ve doğru pasifi al: evrimleşir.`} en={`Each level, pick a new weapon or passive. Max a weapon to Level ${wiki.weaponMaxLevel} with the right passive and it evolves.`} />],
            [<T key="a" tr="Şafağa kadar dayan" en="Last until dawn" />, <T key="b" tr="Kızıl Ay Laneti yükseldikçe gece zorlaşır. 5. dakikada uyanan boss'u yen, sıradaki haritayı aç." en="The night gets harder as the Blood Moon Curse rises. Beat the boss that wakes at minute 5 to open the next map." />],
          ].map(([h, b], i) => (
            <li key={i} className="rounded-3xl border border-white/[0.07] bg-white/[0.015] p-5">
              <div className="font-mono text-xs text-crimson-soft">0{i + 1}</div>
              <h3 className="mt-2 font-medium">{h}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{b}</p>
            </li>
          ))}
        </ol>
      </section>
    </WikiShell>
  )
}
