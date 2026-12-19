export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="om" cx=".38" cy=".34" r=".7">
          <stop offset="0" stopColor="#ff7468" />
          <stop offset=".45" stopColor="#e5323f" />
          <stop offset="1" stopColor="#5c0c18" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="14" fill="url(#om)" />
      <circle cx="21.5" cy="11.5" r="11" fill="#08080a" opacity=".6" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="text-[17px] font-semibold tracking-tight">
        Ozars <span className="font-serif text-[20px] font-normal italic text-crimson-soft">Studio</span>
      </span>
    </span>
  )
}
