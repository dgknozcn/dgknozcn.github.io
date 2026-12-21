import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Crown,
  Flame,
  Gem,
  Hand,
  Infinity as InfinityIcon,
  Mail,
  Map,
  ShieldCheck,
  Sparkles,
  Swords,
  Timer,
  WifiOff,
} from "lucide-react"
import { BlurFade } from "@/components/magicui/blur-fade"
import { BorderBeam } from "@/components/magicui/border-beam"
import { FlickeringGrid } from "@/components/magicui/flickering-grid"
import { Iphone } from "@/components/magicui/iphone"
import { MagicCard } from "@/components/magicui/magic-card"
import { Marquee } from "@/components/magicui/marquee"
import { NumberTicker } from "@/components/magicui/number-ticker"
import { ShimmerButton } from "@/components/magicui/shimmer-button"
import { cn } from "@/lib/utils"
import { wiki } from "@/lib/wiki/data"
import { T } from "./t"

/* ---------- shared ---------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-foreground/70">
      <span className="size-1.5 rounded-full bg-crimson-soft shadow-[0_0_10px_2px_rgba(255,90,102,.6)]" />
      {children}
    </span>
  )
}

function SectionHead({ eyebrow, title, body, center = false }: { eyebrow: React.ReactNode; title: React.ReactNode; body?: React.ReactNode; center?: boolean }) {
  return (
    <BlurFade inView className={cn("mb-14 max-w-2xl", center && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-[3.25rem]">{title}</h2>
      {body && <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{body}</p>}
    </BlurFade>
  )
}

const Serif = ({ children }: { children: React.ReactNode }) => (
  <span className="font-serif font-normal italic tracking-[-0.01em] text-crimson-soft">{children}</span>
)

/* ---------- ticker strip ---------- */

const tags = [
  { tr: "Pixel art", en: "Pixel art" },
  { tr: "Tek elle oynanır", en: "One-handed" },
  { tr: "Roguelike", en: "Roguelike" },
  { tr: "Çevrim dışı", en: "Offline-first" },
  { tr: "Kısa oturumlar", en: "Short sessions" },
  { tr: "Hesap gerekmez", en: "No account needed" },
  { tr: "Bulmaca", en: "Puzzle" },
  { tr: "Gündelik araçlar", en: "Everyday tools" },
]

export function TagStrip() {
  return (
    <div className="relative border-y border-white/[0.06] bg-white/[0.015] py-5">
      <Marquee pauseOnHover className="[--duration:38s] [--gap:3rem]">
        {tags.map((t) => (
          <span key={t.en} className="flex items-center gap-12 whitespace-nowrap font-mono text-sm uppercase tracking-[0.14em] text-foreground/45">
            <T tr={t.tr} en={t.en} />
            <span aria-hidden className="size-1 rotate-45 bg-crimson-soft/70" />
          </span>
        ))}
      </Marquee>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background" />
    </div>
  )
}

/* ---------- games bento ---------- */

// All playable heroes, in the game's order (idle sheets come from the wiki export).
const cast = wiki.characters.map((c) => ({ id: c.id, src: c.sprite?.src ?? "", frames: c.sprite?.frames ?? 4, tr: c.name.tr, en: c.name.en }))

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <MagicCard
      className={cn("overflow-hidden rounded-3xl", className)}
      gradientFrom="#ff5a66"
      gradientTo="#7a1020"
      gradientColor="#2a0e14"
      gradientOpacity={0.55}
      gradientSize={320}
    >
      {children}
    </MagicCard>
  )
}

export function Games() {
  return (
    <section id="games" className="scroll-mt-24 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow={<T tr="Oyunlar ve uygulamalar" en="Games and apps" />}
          title={<T tr={<>Küçük ekip, <Serif>bitmiş işler.</Serif></>} en={<>Small team, <Serif>finished work.</Serif></>} />}
          body={<T tr="Her proje tek bir fikri sonuna kadar parlatma denemesi. Net kontroller, el yapımı pixel'ler ve gereksiz hiçbir şey." en="Every project is an attempt to polish one idea all the way. Crisp controls, handmade pixels and nothing you don't need." />}
        />

        <div className="grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto]">
          {/* Crimson Night */}
          <BlurFade inView className="min-w-0 md:col-span-4 md:row-span-2">
            <Card className="h-full">
              <div className="relative flex h-full flex-col justify-between gap-10 p-7 md:p-10">
                <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(circle_at_38%_34%,#ff7a6e,#d92a3a_40%,#5c0c18_75%)] opacity-60 blur-[2px]" />
                <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(circle_at_70%_30%,transparent_40%,#0f0f12_72%)]" />
                <div className="relative">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-crimson/15 px-2.5 py-1 text-xs font-medium text-crimson-soft ring-1 ring-crimson/30">iOS</span>
                    <span className="rounded-full bg-crimson/15 px-2.5 py-1 text-xs font-medium text-crimson-soft ring-1 ring-crimson/30">Android</span>
                    <a href="https://apps.apple.com/app/crimson-night-blood-moon/id6849163434" target="_blank" rel="noopener" className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-foreground ring-1 ring-white/20 transition-colors hover:bg-white/15"><T tr="App Store'da yayında" en="Out now on the App Store" /></a>
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-foreground/70 ring-1 ring-white/10"><T tr="Android çok yakında" en="Android coming soon" /></span>
                  </div>
                  <img src="/img/crimson-night-logo.png" alt="Crimson Night: Blood Moon" width={252} height={156} className="pixelated mt-6 w-[min(100%,330px)] drop-shadow-[0_10px_30px_rgba(229,50,63,.35)]" />
                  <p className="mt-5 max-w-md text-pretty text-[17px] leading-relaxed text-muted">
                    <T
                      tr="Kızıl Ay doğdu ve sen son nöbetçisin. Tek parmakla hareket et, silahların kendiliğinden saldırsın; gücünü seç, silahlarını evrimleştir ve sabaha kadar dayan."
                      en="The Blood Moon has risen and you are the last watchman. Move with one finger while your weapons fire on their own; pick your powers, evolve your arsenal and survive until dawn."
                    />
                  </p>
                </div>
                <div className="relative flex flex-wrap items-end justify-between gap-8">
                  <div className="relative w-full min-w-0 sm:w-auto sm:flex-1" aria-label="Characters">
                    <Marquee pauseOnHover className="p-0 [--duration:38s] [--gap:1.25rem] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
                      {cast.map((c, i) => (
                        <div key={c.id} className="flex w-16 flex-col items-center gap-2">
                          <div className="sprite size-12 sm:size-16" style={{ backgroundImage: `url(${c.src})`, ["--f" as string]: c.frames, animationDelay: `${-i * 0.17}s` }} />
                          <span className="whitespace-nowrap font-pixel text-[11px] text-foreground/60"><T tr={c.tr} en={c.en} /></span>
                        </div>
                      ))}
                    </Marquee>
                  </div>
                  <a href="#crimson-night" className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground/90 hover:text-foreground">
                    <T tr="Oyunu incele" en="See the game" />
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
              <BorderBeam size={260} duration={9} colorFrom="#ff5a66" colorTo="#ff8a5c" />
            </Card>
          </BlurFade>

          {/* Tiny Junction */}
          <BlurFade inView delay={0.08} className="md:col-span-2">
            <Card className="h-full">
              <div className="flex h-full flex-col">
                <div className="relative h-40 overflow-hidden bg-[radial-gradient(90%_80%_at_30%_10%,#1d3542,transparent_70%),linear-gradient(160deg,#122029,#0b1216)]">
                  <svg viewBox="0 0 400 160" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
                    <g fill="none" strokeLinecap="round">
                      <path d="M-20 120 C 90 120 120 80 200 80 S 330 40 420 40" stroke="#2b4250" strokeWidth="18" />
                      <path d="M200 80 C 260 80 290 125 420 128" stroke="#2b4250" strokeWidth="18" />
                      <path d="M-20 115 C 90 115 120 75 200 75 S 330 35 420 35 M-20 125 C 90 125 120 85 200 85 S 330 45 420 45" stroke="#9fb6c1" strokeWidth="1.5" />
                      <path d="M200 75 C 260 75 290 120 420 123 M200 85 C 260 85 290 130 420 133" stroke="#9fb6c1" strokeWidth="1.5" />
                    </g>
                    <circle cx="200" cy="80" r="10" fill="#0b1216" stroke="#f4e9dc" strokeWidth="2" />
                    <circle cx="200" cy="80" r="3" fill="#f4e9dc" />
                    <rect x="34" y="106" width="34" height="20" rx="5" fill="#ffb648" transform="rotate(-5 51 116)" />
                    <rect x="76" y="98" width="34" height="20" rx="5" fill="#4ec3a8" transform="rotate(-16 93 108)" />
                    <rect x="116" y="84" width="34" height="20" rx="5" fill="#ff5e6c" transform="rotate(-22 133 94)" />
                    <rect x="340" y="18" width="50" height="40" rx="8" fill="#ff5e6c" />
                    <rect x="340" y="108" width="50" height="40" rx="8" fill="#4ec3a8" />
                  </svg>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-semibold tracking-tight">Tiny Junction</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">
                    <T tr="Makasları değiştir, her renkli vagonu kendi rengindeki istasyona yönlendir. Sade görünen, gittikçe kafa yoran bir bulmaca." en="Switch the tracks and route each colorful wagon to its matching station. A puzzle that looks simple and keeps getting trickier." />
                  </p>
                  <div className="mt-5 flex gap-4 text-sm text-foreground/70">
                    <a href="/privacy.html" className="hover:text-foreground"><T tr="Gizlilik" en="Privacy" /></a>
                    <a href="/terms.html" className="hover:text-foreground"><T tr="Şartlar" en="Terms" /></a>
                  </div>
                </div>
              </div>
            </Card>
          </BlurFade>

          {/* Apps */}
          <BlurFade inView delay={0.16} className="md:col-span-2">
            <div id="apps" className="scroll-mt-28 h-full">
              <Card className="h-full">
                <div className="flex h-full flex-col p-7">
                  <div className="grid w-fit grid-cols-4 gap-2.5" aria-hidden>
                    {Array.from({ length: 8 }).map((_, i) => (
                      <span
                        key={i}
                        className={cn(
                          "size-10 rounded-[11px] border border-dashed border-white/12 bg-white/[0.02]",
                          i === 5 && "border-0 bg-[radial-gradient(circle_at_35%_30%,#ff7468,#e5323f_45%,#5c0c18)] shadow-[0_8px_24px_rgba(229,50,63,.4)]",
                          (i === 1 || i === 6) && "border-solid bg-white/[0.06]"
                        )}
                      />
                    ))}
                  </div>
                  <h3 className="mt-7 text-xl font-semibold tracking-tight"><T tr="Uygulamalar yolda" en="Apps on the way" /></h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    <T tr="Oyunlardaki özeni gündelik işlere taşıyoruz: hızlı açılan, tek elle kullanılan, verini kendine saklayan araçlar." en="We're bringing the same care to everyday tasks: tools that open fast, work with one hand and keep your data to themselves." />
                  </p>
                </div>
              </Card>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}

/* ---------- Crimson Night spotlight ---------- */

const features = [
  { icon: Hand, tr: ["Tek parmak", "Ekranın altında sürükle; silahların en yakın düşmana kendiliğinden saldırır."], en: ["One thumb", "Drag at the bottom of the screen; your weapons auto-target the closest enemy."] },
  { icon: Sparkles, tr: ["Silah evrimleri", "Doğru pasifle birleşen silahlar çok daha güçlü hâllerine dönüşür."], en: ["Weapon evolutions", "Pair a weapon with the right passive and it transforms into something far deadlier."] },
  { icon: Gem, tr: ["Relikler", "Nadir, destansı ve efsanevi reliklerle her turda farklı bir yapı kur."], en: ["Relics", "Rare, epic and legendary relics make every build different."] },
  { icon: Crown, tr: ["Dev bosslar", "Kızıl Lord, Kök Ana ve Kanlı Kontes, kendi haritalarında seni bekliyor."], en: ["Giant bosses", "The Crimson Lord, the Root Mother and the Blood Countess await on their own maps."] },
  { icon: InfinityIcon, tr: ["Sonsuz Mod", "Ölene kadar süren turlar ve çevrim içi liderlik tablosu."], en: ["Endless Mode", "Runs that last until you fall, with an online leaderboard."] },
  { icon: WifiOff, tr: ["Çevrim dışı", "İnternet gerekmez, hesap açman gerekmez."], en: ["Offline", "No connection and no account required."] },
]

const stats = [
  { n: 15, icon: Swords, tr: "kahraman", en: "heroes" },
  { n: 3, icon: Map, tr: "lanetli harita", en: "cursed maps" },
  { n: 5, icon: Timer, tr: "dakikalık turlar", en: "minute runs" },
  { n: 1, icon: Hand, tr: "el yeter", en: "hand is enough" },
]

const shots = [
  ["cn-01_kizil_ay", "cn-en-01_blood_moon"],
  ["cn-02_tek_parmak", "cn-en-02_one_thumb"],
  ["cn-03_relikler", "cn-en-03_relics"],
  ["cn-04_karakterler", "cn-en-04_heroes"],
  ["cn-05_yetenek_agaci", "cn-en-05_skill_tree"],
  ["cn-06_lanetli_alanlar", "cn-en-06_bosses"],
  ["cn-07_safak", "cn-en-07_dawn"],
  ["cn-08_tek_el", "cn-en-08_short_runs"],
]

export function CrimsonNight() {
  return (
    <section id="crimson-night" className="relative scroll-mt-20 overflow-hidden py-28 md:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_40%,rgba(229,50,63,.16),transparent_70%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <BlurFade inView direction="right" className="relative mx-auto w-full max-w-[320px]">
          <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-crimson/30 blur-[80px]" />
          <div data-l="tr"><Iphone src="/img/ss-02_play_210.webp" /></div>
            <div data-l="en"><Iphone src="/img/ss-en-boss.webp" /></div>
          <div className="absolute -right-6 top-24 hidden rounded-2xl border border-white/10 bg-black/70 px-4 py-3 shadow-2xl backdrop-blur-xl sm:block">
            <div className="flex items-center gap-2 text-xs text-muted"><Flame className="size-3.5 text-ember" /><T tr="Kızıl Ay Laneti" en="Blood Moon Curse" /></div>
            <div className="mt-1 text-sm font-medium"><T tr="Düşmanlar güçleniyor" en="Enemies grow stronger" /></div>
          </div>
          <div className="absolute -left-8 bottom-28 hidden rounded-2xl border border-white/10 bg-black/70 px-4 py-3 shadow-2xl backdrop-blur-xl sm:block">
            <div className="flex items-center gap-2 text-xs text-muted"><Clock className="size-3.5 text-crimson-soft" /><T tr="Şafağa kalan" en="Until dawn" /></div>
            <div className="mt-1 font-mono text-lg font-medium tabular-nums">02:10</div>
          </div>
        </BlurFade>

        <div>
          <SectionHead
            eyebrow="Crimson Night: Blood Moon"
            title={<T tr={<>Kızıl Ay doğdu. <Serif>Sabaha kadar dayan.</Serif></>} en={<>The Blood Moon has risen. <Serif>Survive until dawn.</Serif></>} />}
            body={<T tr="Dikey ekranda tek elle oynanan, pixel art bir hayatta kalma roguelike'ı. Her tur birkaç dakika sürer, ama hiçbir tur bir öncekine benzemez." en="A one-handed, portrait pixel-art survival roguelike. Every run takes minutes, and no two runs are alike." />}
          />
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {features.map((f, i) => (
              <BlurFade key={f.en[0]} inView delay={0.04 * i}>
                <div className="flex gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02]">
                    <f.icon className="size-[18px] text-crimson-soft" />
                  </div>
                  <div>
                    <h3 className="font-medium tracking-tight"><T tr={f.tr[0]} en={f.en[0]} /></h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted"><T tr={f.tr[1]} en={f.en[1]} /></p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-6xl px-6">
        <div className="grid grid-cols-2 divide-white/[0.06] overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.015] md:grid-cols-4 md:divide-x">
          {stats.map((s) => (
            <div key={s.en} className="flex flex-col gap-3 p-7 md:p-8">
              <s.icon className="size-5 text-foreground/40" />
              <div className="text-5xl font-semibold tracking-tighter tabular-nums"><NumberTicker value={s.n} startValue={0} /></div>
              <div className="text-sm text-muted"><T tr={s.tr} en={s.en} /></div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-20">
        <Marquee pauseOnHover className="[--duration:60s] [--gap:1.25rem]">
          {shots.map(([tr, en]) => (
            <span key={tr} className="contents">
              <img data-l="tr" src={`/img/${tr}.webp`} alt="Crimson Night: Blood Moon" loading="lazy" width={600} height={1305} className="h-[380px] w-auto rounded-[22px] border border-white/10 md:h-[460px]" />
              <img data-l="en" src={`/img/${en}.webp`} alt="Crimson Night: Blood Moon" loading="lazy" width={600} height={1305} className="h-[380px] w-auto rounded-[22px] border border-white/10 md:h-[460px]" />
            </span>
          ))}
        </Marquee>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background" />
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl flex-wrap items-center justify-center gap-4 px-6">
        <a href="https://apps.apple.com/app/crimson-night-blood-moon/id6849163434" target="_blank" rel="noopener" aria-label="Download Crimson Night: Blood Moon on the App Store" className="inline-flex items-center gap-3 rounded-2xl border border-white/12 bg-black px-5 py-3 transition-colors hover:border-white/30">
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden><path d="M16.37 12.6c-.02-2.28 1.86-3.38 1.95-3.43-1.06-1.55-2.71-1.76-3.3-1.79-1.4-.14-2.74.83-3.45.83-.71 0-1.81-.81-2.98-.79-1.53.02-2.94.89-3.73 2.26-1.59 2.76-.41 6.85 1.14 9.09.76 1.1 1.66 2.33 2.84 2.28 1.14-.05 1.57-.74 2.95-.74 1.37 0 1.77.74 2.97.71 1.23-.02 2-1.11 2.75-2.21.87-1.27 1.22-2.5 1.24-2.57-.03-.01-2.37-.91-2.38-3.64zM14.1 5.9c.63-.76 1.05-1.82.94-2.87-.9.04-2 .6-2.65 1.36-.58.67-1.09 1.75-.95 2.78 1 .08 2.03-.51 2.66-1.27z" /></svg>
          <span className="leading-tight">
            <span className="block text-[11px] text-foreground/60"><T tr="Hemen indirin" en="Download on the" /></span>
            <span className="block text-lg font-semibold tracking-tight">App Store</span>
          </span>
        </a>
        <span className="inline-flex items-center gap-3 rounded-2xl border border-white/12 bg-black px-5 py-3">
          <svg viewBox="0 0 24 24" className="size-7" aria-hidden><path fill="#00d7fe" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2z"/><path fill="#ffce00" d="m16.8 8.6-3.4 3.4 3.4 3.4 3.8-2.2c.8-.5.8-1.7 0-2.2z"/><path fill="#ff3a44" d="M16.8 15.4 13.4 12l-9.8 10.2c.4.2.9.2 1.4-.1z"/><path fill="#00f076" d="M5 1.9c-.5-.3-1-.3-1.4-.1L13.4 12l3.4-3.4z"/></svg>
          <span className="leading-tight">
            <span className="block text-[11px] text-foreground/60"><T tr="Çok yakında" en="Coming soon on" /></span>
            <span className="block text-lg font-semibold tracking-tight">Google Play</span>
          </span>
        </span>
        <a href="/crimson-night/wiki" className="inline-flex items-center gap-1.5 rounded-2xl border border-white/12 px-5 py-3 text-sm font-medium text-foreground/90 transition-colors hover:border-crimson-soft/50 hover:text-foreground">
          <T tr="Oyun wikisi" en="Game wiki" /> <ArrowRight className="size-4" />
        </a>
        <a href="/crimson-night-privacy.html" className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline">
          <T tr="Gizlilik politikası" en="Privacy policy" />
        </a>
      </div>
    </section>
  )
}

/* ---------- principles ---------- */

const principles = [
  { icon: Timer, tr: ["Kısa ve öz", "Kahve soğumadan biten oyun turları, iki dokunuşta işini gören uygulamalar. Zamanına saygı duyuyoruz."], en: ["Short and to the point", "Game runs that end before your coffee cools, apps that get the job done in two taps. Your time matters."] },
  { icon: Hand, tr: ["Tek elle, her yerde", "Dikey ekran, tek parmak, çoğu zaman internet bile gerekmez. Her şey telefonun nasıl tutulduğuna göre tasarlanır."], en: ["One hand, anywhere", "Portrait screen, one thumb, often no connection needed. Everything is designed around how you hold your phone."] },
  { icon: ShieldCheck, tr: ["Kullanıcıya saygı", "Hesap yok, gereksiz veri yok. Reklamlar yalnızca sen istersen; satın almalar her zaman isteğe bağlı."], en: ["Respect for people", "No accounts, no needless data. Ads only when you choose to watch; purchases are always optional."] },
]

export function Principles() {
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          center
          eyebrow={<T tr="Nasıl çalışıyoruz" en="How we work" />}
          title={<T tr={<>Büyük bütçeler yerine <Serif>küçük, özenli işler.</Serif></>} en={<>Small, careful work <Serif>over big budgets.</Serif></>} />}
        />
        <div className="grid gap-4 md:grid-cols-3">
          {principles.map((p, i) => (
            <BlurFade key={p.en[0]} inView delay={0.08 * i}>
              <Card className="h-full">
                <div className="p-8">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-crimson/25 to-crimson/5">
                    <p.icon className="size-5 text-crimson-soft" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight"><T tr={p.tr[0]} en={p.en[0]} /></h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted"><T tr={p.tr[1]} en={p.en[1]} /></p>
                </div>
              </Card>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- contact ---------- */

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 pb-28 md:pb-36">
      <div className="mx-auto max-w-6xl px-6">
        <BlurFade inView>
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0c0a0b] px-6 py-20 text-center md:py-28">
            <FlickeringGrid className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_100%,#000,transparent)]" squareSize={3} gridGap={6} color="#ff5a66" maxOpacity={0.35} flickerChance={0.08} />
            <div aria-hidden className="absolute bottom-[-12rem] left-1/2 -z-10 h-[24rem] w-[44rem] -translate-x-1/2 rounded-full bg-crimson/30 blur-[120px]" />
            <Eyebrow><T tr="İletişim" en="Contact" /></Eyebrow>
            <h2 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-6xl">
              <T tr={<>Bir fikrin mi var? <Serif>Yaz bize.</Serif></>} en={<>Got something to say? <Serif>Write to us.</Serif></>} />
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-muted">
              <T tr="Destek, geri bildirim, basın veya iş birliği. Her mesajı okuyoruz." en="Support, feedback, press or partnerships. We read every message." />
            </p>
            <div className="mt-10 flex flex-col items-center gap-4">
              <a href="mailto:ozarsstudio@gmail.com" tabIndex={-1}>
                <ShimmerButton background="linear-gradient(180deg,#e5323f,#a3162a)" shimmerColor="#ffd3cc" className="h-12 px-6 text-[15px] font-medium">
                  <Mail className="mr-2 size-4" />
                  ozarsstudio@gmail.com
                  <ArrowUpRight className="ml-2 size-4" />
                </ShimmerButton>
              </a>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
