import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { WikiShell } from "@/components/wiki/shell"
import {
  BossesSection, CharactersSection, MapsSection, MechanicsSection, ModesSection, MonstersSection, PassivesSection,
  ProgressionSection, RelicsSection, WeaponsSection, tocs,
} from "@/components/wiki/sections"
import { Tx } from "@/components/wiki/ui"
import { sections, sectionsById, type SectionId } from "@/lib/wiki/data"

export const dynamicParams = false

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params
  const s = sectionsById[section]
  if (!s) return {}
  return {
    title: `${s.title.en} · Crimson Night Wiki`,
    description: `Crimson Night: Blood Moon wiki – ${s.title.en}: ${s.blurb.en}. ${s.title.tr}: ${s.blurb.tr}.`,
    alternates: { canonical: `/crimson-night/wiki/${s.id}` },
    openGraph: { title: `${s.title.en} · Crimson Night Wiki`, url: `https://ozarsstudio.com/crimson-night/wiki/${s.id}`, images: ["/img/og-card.jpg"] },
  }
}

const body: Record<SectionId, () => React.ReactNode> = {
  maps: MapsSection, monsters: MonstersSection, bosses: BossesSection, characters: CharactersSection,
  weapons: WeaponsSection, passives: PassivesSection, relics: RelicsSection, modes: ModesSection,
  progression: ProgressionSection, mechanics: MechanicsSection,
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const s = sectionsById[section]
  if (!s) notFound()
  const Body = body[s.id]
  return (
    <WikiShell active={s.id} title={<Tx t={s.title} />} intro={<Tx t={s.blurb} />} toc={tocs[s.id]}>
      <Body />
    </WikiShell>
  )
}
