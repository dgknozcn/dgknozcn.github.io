import raw from "./data.json"

/** Two-language text from the game (tr = source, en = translations/en.json). */
export type Tx = { tr: string; en: string }
export type Sprite = { src: string; frames: number; w: number; h: number }

export type MapEvent = { time: number; type: string; enemy?: string; event?: string; count?: number }
export type GameMap = {
  id: string; name: Tx; desc: Tx; danger: number; unlock: string | null; boss: string; bossTime: number
  fog: boolean; obstacles: number; ground: Sprite | null; enemies: string[]; events: MapEvent[]
}
export type Enemy = {
  id: string; kind: "enemy" | "miniboss" | "boss"; name: Tx; behavior: string
  about: Tx | null; tip: Tx | null; drop: Tx | null
  health: number; speed: number; damage: number; xp: number
  maps: string[]; sprite: Sprite | null; traits: string[]; inBestiary: boolean
  parent?: string; phases?: { at: number; name: Tx }[]; summons?: string[]
}
export type Character = {
  id: string; name: Tx; desc: Tx; weapon: string
  stats: { max_health: number; move_speed: number; regen?: number; armor?: number; cooldown_mult?: number; damage_mult?: number }
  ability: { name: Tx; desc: Tx }; unlock: { currency: "free" | "moon" | "ruby"; amount: number }
  portrait: Sprite | null; sprite: Sprite | null; costumes: { id: string; name: Tx }[]
}
export type Weapon = {
  id: string; name: Tx; desc: Tx; class: string; evolution: boolean; from: string | null
  evolvesTo: string | null; needsPassive: string | null
  base: Record<string, number | boolean>; levels: { level: number; bonus: Record<string, number> }[]
  icon: Sprite | null; starterOf: string | null
}
export type Passive = { id: string; name: Tx; category: Tx; desc: Tx; icon: Sprite | null; evolves: string[] }
export type Relic = { id: string; name: Tx; rarity: string; category: Tx; desc: Tx; drawback: Tx | null; icon: Sprite | null }
export type Mode = {
  id: string; icon?: string; name: Tx; tagline: Tx; points: Tx[]; showDifficulties?: boolean; dailyMods?: boolean
}

type Data = {
  game: string; sourceCommit: string; weaponMaxLevel: number; passiveMaxLevel: number
  elite: { health: number; damage: number; scale: number; xp: number }
  endless: Record<string, number>
  maps: GameMap[]
  difficulties: { id: string; name: Tx; hp: number; damage: number; spawn: number; reward: number }[]
  enemies: Enemy[]; characters: Character[]; weapons: Weapon[]; statNames: Record<string, Tx>
  passives: Passive[]; relics: Relic[]; rarities: Record<string, { name: Tx; color: string }>
  meta: { id: string; name: Tx; desc: Tx; cost: number[]; icon: Sprite | null }[]
  skillTree: { id: string; name: Tx; color: string; nodes: { id: string; name: Tx; desc: Tx; max: number }[] }[]
  curse: { at: number; name: Tx; color: string }[]
  mapEvents: { id: string; name: Tx; desc: Tx; time: number; color: string }[]
  eliteAffixes: { id: string; name: Tx; color: string }[]
  dailyMods: { id: string; name: Tx; desc: Tx }[]
  modes: Mode[]
  logo: Sprite | null; chest: Sprite | null
}

export const wiki = raw as unknown as Data

const index = <T extends { id: string }>(xs: T[]) => Object.fromEntries(xs.map((x) => [x.id, x])) as Record<string, T>
export const mapsById = index(wiki.maps)
export const enemiesById = index(wiki.enemies)
export const weaponsById = index(wiki.weapons)
export const passivesById = index(wiki.passives)
export const charactersById = index(wiki.characters)
export const mapEventsById = index(wiki.mapEvents)

export const monsters = wiki.enemies.filter((e) => e.kind === "enemy" && !e.parent)
export const bosses = [...wiki.enemies.filter((e) => e.kind === "boss"), ...wiki.enemies.filter((e) => e.kind === "miniboss")]
export const baseWeapons = wiki.weapons.filter((w) => !w.evolution)
export const evolutions = wiki.weapons.filter((w) => w.evolution)

/** Weapon stats at a level (base + every bonus up to it). */
export function weaponStatsAt(w: Weapon, level: number) {
  const s: Record<string, number | boolean> = { ...w.base }
  for (const l of w.levels) {
    if (l.level > level) break
    for (const [k, v] of Object.entries(l.bonus)) s[k] = Number(s[k] ?? 0) + v
  }
  return s
}

export type SectionId =
  | "maps" | "monsters" | "bosses" | "characters" | "weapons" | "passives" | "relics" | "modes" | "progression" | "mechanics"

export const sections: { id: SectionId; title: Tx; blurb: Tx; count?: number }[] = [
  { id: "maps", title: { tr: "Haritalar", en: "Maps" }, blurb: { tr: "Arenalar, dalga planları ve olaylar", en: "Arenas, wave plans and events" }, count: wiki.maps.length },
  { id: "monsters", title: { tr: "Canavarlar", en: "Monsters" }, blurb: { tr: "Koleksiyon defterindeki her yaratık", en: "Every creature in the bestiary" }, count: monsters.length },
  { id: "bosses", title: { tr: "Bosslar", en: "Bosses" }, blurb: { tr: "Fazlar, saldırılar ve taktikler", en: "Phases, attacks and tactics" }, count: bosses.length },
  { id: "characters", title: { tr: "Karakterler", en: "Heroes" }, blurb: { tr: "Statlar, yetenekler, açılma bedelleri", en: "Stats, abilities and unlock costs" }, count: wiki.characters.length },
  { id: "weapons", title: { tr: "Silahlar ve evrimler", en: "Weapons & evolutions" }, blurb: { tr: "Seviyeler ve evrim tarifleri", en: "Levels and evolution recipes" }, count: wiki.weapons.length },
  { id: "passives", title: { tr: "Pasifler", en: "Passives" }, blurb: { tr: "Tur içi geliştirmeler", en: "In-run upgrades" }, count: wiki.passives.length },
  { id: "relics", title: { tr: "Relikler", en: "Relics" }, blurb: { tr: "Oyun tarzını değiştiren nadir eşyalar", en: "Rare items that change your build" }, count: wiki.relics.length },
  { id: "modes", title: { tr: "Oyun modları", en: "Game modes" }, blurb: { tr: "Hikâye, Sonsuz, Günlük ve dahası", en: "Story, Endless, Daily and more" }, count: wiki.modes.length },
  { id: "progression", title: { tr: "Gelişim", en: "Progression" }, blurb: { tr: "Kalıcı geliştirmeler ve yetenek ağacı", en: "Permanent upgrades and skill tree" } },
  { id: "mechanics", title: { tr: "Mekanikler", en: "Mechanics" }, blurb: { tr: "Kızıl Ay Laneti, olaylar, elitler", en: "Blood Moon Curse, events, elites" } },
]
export const sectionsById = index(sections)

/** Where an entity lives in the wiki. */
export function hrefFor(kind: "map" | "enemy" | "weapon" | "passive" | "character" | "relic", id: string) {
  const base = "/crimson-night/wiki"
  switch (kind) {
    case "map": return `${base}/maps#${id}`
    case "enemy": return `${base}/${enemiesById[id]?.kind === "enemy" ? "monsters" : "bosses"}#${id}`
    case "weapon": return `${base}/weapons#${id}`
    case "passive": return `${base}/passives#${id}`
    case "character": return `${base}/characters#${id}`
    case "relic": return `${base}/relics#${id}`
  }
}
