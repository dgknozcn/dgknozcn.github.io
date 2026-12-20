import { Wordmark } from "./logo"
import { T } from "./t"

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Wordmark />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            <T tr="Mobil için özenli oyunlar ve gündelik hayatı kolaylaştıran uygulamalar yapan bağımsız stüdyo." en="An independent studio making carefully crafted mobile games and everyday apps." />
          </p>
        </div>
        <FooterCol title={<T tr="Oyunlar" en="Games" />} items={[
          { href: "/#crimson-night", label: "Crimson Night: Blood Moon" },
          { href: "/crimson-night/wiki", label: "Crimson Night Wiki" },
          { href: "/#games", label: "Tiny Junction" },
        ]} />
        <FooterCol title={<T tr="Yasal" en="Legal" />} items={[
          { href: "/crimson-night-privacy.html", label: <T tr="Crimson Night gizlilik" en="Crimson Night privacy" /> },
          { href: "/privacy.html", label: <T tr="Tiny Junction gizlilik" en="Tiny Junction privacy" /> },
          { href: "/terms.html", label: <T tr="Tiny Junction şartlar" en="Tiny Junction terms" /> },
        ]} />
        <FooterCol title={<T tr="İletişim" en="Contact" />} items={[
          { href: "mailto:ozarsstudio@gmail.com", label: "ozarsstudio@gmail.com" },
        ]} />
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-xs text-muted/80">
          <span>© 2026 Ozars Studio</span>
          <span><T tr="Gece yarısı yağıyla yapıldı." en="Made with midnight oil." /></span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }: { title: React.ReactNode; items: { href: string; label: React.ReactNode }[] }) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-muted/70">{title}</h3>
      <ul className="space-y-2.5 text-sm">
        {items.map((i) => (
          <li key={i.href}><a href={i.href} className="text-foreground/80 transition-colors hover:text-foreground">{i.label}</a></li>
        ))}
      </ul>
    </div>
  )
}
