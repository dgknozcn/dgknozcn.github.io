"use client"

import { useRef, useState } from "react"

const NO_SHRINK = 0.8
const NO_MIN = 0.35
const YES_GROW = 0.35
const YES_MAX = 2.6

export function Apology() {
  const [noScale, setNoScale] = useState(1)
  const [yesScale, setYesScale] = useState(1)
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null)
  const [accepted, setAccepted] = useState(false)
  const noRef = useRef<HTMLButtonElement>(null)
  const yesRef = useRef<HTMLButtonElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  function onNo() {
    const btn = noRef.current
    const nextScale = Math.max(NO_MIN, noScale * NO_SHRINK)
    const w = (btn?.offsetWidth ?? 120) * nextScale
    const h = (btn?.offsetHeight ?? 56) * nextScale
    const pad = 16
    const maxX = Math.max(pad, window.innerWidth - w - pad)
    const maxY = Math.max(pad, window.innerHeight - h - pad)
    let x = 0
    let y = 0
    // Keep clear of the (growing) Evet button, the question and the spot it was just tapped at.
    const nextYes = Math.min(YES_MAX, yesScale + YES_GROW)
    const avoid: DOMRect[] = []
    if (titleRef.current) avoid.push(titleRef.current.getBoundingClientRect())
    if (yesRef.current) {
      // Evet is about to grow, so avoid the size it will have, not the size it has now.
      const r = yesRef.current.getBoundingClientRect()
      const k = nextYes / yesScale
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      avoid.push(new DOMRect(cx - (r.width * k) / 2, cy - (r.height * k) / 2, r.width * k, r.height * k))
    }
    const hits = (r: DOMRect) => x < r.right + 12 && x + w > r.left - 12 && y < r.bottom + 12 && y + h > r.top - 12
    for (let i = 0; i < 60; i++) {
      x = pad + Math.random() * (maxX - pad)
      y = pad + Math.random() * (maxY - pad)
      const farFromLast = !noPos || Math.hypot(x - noPos.x, y - noPos.y) > 100
      if (farFromLast && !avoid.some(hits)) break
    }
    setNoPos({ x, y })
    setNoScale(nextScale)
    setYesScale(nextYes)
  }

  return (
    <main className={accepted ? "apology accepted" : "apology"}>
      <style>{css}</style>
      <div className="hearts" aria-hidden>
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ left: `${(i * 7.3 + 4) % 100}%`, animationDelay: `${(i * 1.7) % 9}s`, animationDuration: `${9 + (i % 5) * 2}s` }}>
            ♥
          </span>
        ))}
      </div>

      {!accepted ? (
        <section className="ask">
          <h1 ref={titleRef}>Hilal beni affeder misin?</h1>
          <div className="buttons">
            <button
              ref={yesRef}
              className="btn yes"
              style={{ transform: `scale(${yesScale})` }}
              onClick={() => setAccepted(true)}
            >
              Evet
            </button>
            <button
              ref={noRef}
              className="btn no"
              style={
                noPos
                  ? { position: "fixed", left: noPos.x, top: noPos.y, transform: `scale(${noScale})`, transformOrigin: "top left", zIndex: 5 }
                  : undefined
              }
              onClick={onNo}
            >
              Hayır
            </button>
          </div>
        </section>
      ) : (
        <section className="rose-wrap" aria-label="Gül">
          <Rose />
        </section>
      )}
    </main>
  )
}

// ASCII rose animation rendered from "ascii-rose-animation" by nam3surnam33uxui
// (https://github.com/nam3surnam33uxui/ascii-rose-animation, MIT License), art area only.
function Rose() {
  return (
    <video
      className="rose"
      src="/ozur-dilerim/gul.mp4"
      poster="/ozur-dilerim/gul-poster.jpg"
      autoPlay
      muted
      loop
      playsInline
      aria-label="Açan bir ASCII gül"
    />
  )
}

const css = `
.apology {
  position: fixed; inset: 0; overflow: hidden;
  display: grid; place-items: center; padding: 24px;
  background: radial-gradient(ellipse at 50% 30%, #3a0d1c 0%, #1a060d 55%, #0c0306 100%);
  color: #ffe5ec; font-family: var(--font-geist-sans), system-ui, sans-serif;
  touch-action: manipulation;
}
.ask { position: relative; z-index: 2; text-align: center; animation: fadeUp .8s ease both; }
.ask h1 {
  font-size: clamp(30px, 7vw, 60px); font-weight: 650; letter-spacing: -0.02em; line-height: 1.15;
  margin: 0 0 72px; text-shadow: 0 0 30px rgba(255, 77, 109, .45);
}
.buttons { display: flex; gap: 28px; justify-content: center; align-items: center; min-height: 120px; }
.btn {
  border: 0; cursor: pointer; font: inherit; font-size: 22px; font-weight: 650;
  padding: 14px 38px; border-radius: 999px; color: #fff;
  transition: transform .35s cubic-bezier(.34,1.56,.64,1), left .35s ease, top .35s ease, box-shadow .2s;
  -webkit-tap-highlight-color: transparent; user-select: none;
}
.btn.yes { background: linear-gradient(135deg, #ff4d6d, #c9184a); box-shadow: 0 10px 30px rgba(201, 24, 74, .45); z-index: 3; }
.btn.yes:hover { box-shadow: 0 12px 40px rgba(255, 77, 109, .7); }
.btn.no { background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.25); }

.hearts span {
  position: absolute; bottom: -40px; color: rgba(255, 77, 109, .35); font-size: 22px;
  animation-name: floatUp; animation-timing-function: linear; animation-iteration-count: infinite; animation-fill-mode: both;
  pointer-events: none;
}
@keyframes floatUp {
  0% { transform: translateY(0) scale(.8); opacity: 0; }
  10% { opacity: 1; }
  100% { transform: translateY(-110dvh) scale(1.3); opacity: 0; }
}
@keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

.apology.accepted { background: #020203; }
.apology.accepted .hearts { opacity: 0; transition: opacity 1.2s; }
.rose-wrap { position: absolute; inset: 0; z-index: 2; }
.rose {
  width: min(150vw, 100dvh * 1.02, 900px); height: auto; aspect-ratio: 720 / 702; display: block; max-width: none;
  position: absolute; left: 50%; top: 50%; translate: -50% -50%;
  background: #020203;
  -webkit-mask-image: radial-gradient(ellipse 72% 72% at 50% 50%, #000 62%, transparent 100%);
  mask-image: radial-gradient(ellipse 72% 72% at 50% 50%, #000 62%, transparent 100%);
  animation: roseIn 1.2s ease-out both;
}
@keyframes roseIn { from { opacity: 0; transform: scale(.92); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .hearts { display: none; }
}
`
