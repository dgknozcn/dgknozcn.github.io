import { ArrowRight, ChevronRight } from "lucide-react"
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text"
import { BlurFade } from "@/components/magicui/blur-fade"
import { Iphone } from "@/components/magicui/iphone"
import { LightRays } from "@/components/magicui/light-rays"
import { Particles } from "@/components/magicui/particles"
import { ShimmerButton } from "@/components/magicui/shimmer-button"
import { WordRotate } from "@/components/magicui/word-rotate"
import { T } from "./t"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-10 md:pt-44">
      {/* background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-18rem] h-[42rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(229,50,63,.32),rgba(229,50,63,.08)_55%,transparent)]" />
        <LightRays count={6} color="rgba(255, 90, 102, 0.18)" blur={40} length="80vh" className="opacity-70" />
        <Particles className="absolute inset-0" quantity={140} ease={70} color="#ffe9e2" size={0.45} staticity={40} />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_30%,transparent_100%)]" />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <BlurFade delay={0.05} inView>
          <a
            href="#crimson-night"
            className="group inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] text-sm backdrop-blur transition hover:border-white/20 hover:bg-white/[0.07]"
          >
            <span className="ml-1 rounded-full bg-crimson/90 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white">
              <T tr="YENİ" en="NEW" />
            </span>
            <AnimatedShinyText className="inline-flex items-center px-3 py-1.5 text-foreground/70">
              <T tr="Crimson Night: Blood Moon çok yakında App Store'da" en="Crimson Night: Blood Moon is coming to the App Store" />
              <ChevronRight className="ml-1 size-3.5 transition-transform group-hover:translate-x-0.5" />
            </AnimatedShinyText>
          </a>
        </BlurFade>

        <BlurFade delay={0.15} inView>
          <h1 className="mt-8 text-balance text-[clamp(2.75rem,7.5vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            <span data-l="tr" lang="tr">
              Cebine sığan{" "}
              <WordRotate words={["oyunlar", "uygulamalar", "dünyalar"]} className="inline-block bg-gradient-to-b from-white via-white to-white/55 bg-clip-text pb-[0.08em] text-transparent" duration={2600} />
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-crimson-soft">takıntılı bir özenle.</span>
            </span>
            <span data-l="en" lang="en">
              Pocket-sized{" "}
              <WordRotate words={["games", "apps", "worlds"]} className="inline-block bg-gradient-to-b from-white via-white to-white/55 bg-clip-text pb-[0.08em] text-transparent" duration={2600} />
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-crimson-soft">made with obsessive care.</span>
            </span>
          </h1>
        </BlurFade>

        <BlurFade delay={0.25} inView>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted md:text-xl">
            <T
              tr="Ozars Studio bağımsız bir mobil stüdyo. Birkaç dakikada açılıp saatlerce aklında kalan oyunlar ve gündelik hayatını sessizce kolaylaştıran uygulamalar yapıyoruz."
              en="Ozars Studio is an independent mobile studio. We make games you can pick up in a minute and think about for hours, and apps that quietly make everyday life easier."
            />
          </p>
        </BlurFade>

        <BlurFade delay={0.35} inView>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="#games" tabIndex={-1}>
              <ShimmerButton background="linear-gradient(180deg,#e5323f,#a3162a)" shimmerColor="#ffd3cc" className="h-12 px-6 text-[15px] font-medium shadow-[0_10px_40px_-10px_rgba(229,50,63,.7)]">
                <T tr="İşlerimizi keşfet" en="Explore our work" />
                <ArrowRight className="ml-2 size-4" />
              </ShimmerButton>
            </a>
            <a href="#contact" className="inline-flex h-12 items-center rounded-full border border-white/12 bg-white/[0.03] px-6 text-[15px] font-medium text-foreground/90 backdrop-blur transition hover:border-white/25 hover:bg-white/[0.06]">
              <T tr="Bize yaz" en="Get in touch" />
            </a>
          </div>
        </BlurFade>
      </div>

      {/* device showcase */}
      <BlurFade delay={0.45} inView offset={40}>
        <div className="relative mx-auto mt-20 flex max-w-5xl items-end justify-center gap-4 px-6 md:mt-24 md:gap-8">
          <div aria-hidden className="absolute inset-x-10 bottom-0 top-1/3 -z-10 rounded-full bg-crimson/25 blur-[100px]" />
          <div className="hidden w-[24%] translate-y-10 -rotate-6 opacity-90 sm:block">
            <div data-l="tr"><Iphone src="/img/ss-04_menu_characters.webp" /></div>
            <div data-l="en"><Iphone src="/img/ss-en-menu_characters.webp" /></div>
          </div>
          <div className="w-[56%] max-w-[300px] sm:w-[30%]">
            <div data-l="tr"><Iphone src="/img/ss-01_play_170.webp" /></div>
            <div data-l="en"><Iphone src="/img/ss-en-play.webp" /></div>
          </div>
          <div className="hidden w-[24%] translate-y-10 rotate-6 opacity-90 sm:block">
            <div data-l="tr"><Iphone src="/img/ss-03_relic.webp" /></div>
            <div data-l="en"><Iphone src="/img/ss-en-relic.webp" /></div>
          </div>
        </div>
      </BlurFade>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
