import { useId } from "react"

/** Ozars "Yörünge" mark: white ring with a sun-yellow moon on its orbit. */
export function LogoMark({ className = "size-7" }: { className?: string }) {
  const id = useId().replace(/:/g, "")
  return (
    <svg viewBox="75 75 362 362" className={className} aria-hidden="true">
      <defs>
        <mask id={`orbit-${id}`} maskUnits="userSpaceOnUse" x="-64" y="-64" width="640" height="640">
          <rect x="-64" y="-64" width="640" height="640" fill="#fff" />
          <circle cx="362.07" cy="149.93" r="68" fill="#000" />
        </mask>
      </defs>
      <circle cx="256" cy="256" r="150" fill="none" stroke="#FFFFFF" strokeWidth="62" mask={`url(#orbit-${id})`} />
      <circle cx="362.07" cy="149.93" r="46" fill="#FFD166" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-7" />
      <span className="text-[19px] font-semibold tracking-[-0.035em]">
        ozars <span className="font-medium text-white/60">studio</span>
      </span>
    </span>
  )
}
