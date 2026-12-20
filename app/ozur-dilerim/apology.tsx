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
    <main className="apology">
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

function Rose() {
  return (
    <svg className="rose" viewBox="0 0 200 320" role="img" aria-label="Kırmızı gül">
      <defs>
        <radialGradient id="petal" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#ff4d6d" />
          <stop offset="60%" stopColor="#d90429" />
          <stop offset="100%" stopColor="#8d0019" />
        </radialGradient>
        <radialGradient id="petalDark" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#e5383b" />
          <stop offset="100%" stopColor="#6a040f" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" x2="1">
          <stop offset="0%" stopColor="#2d6a4f" />
          <stop offset="100%" stopColor="#52b788" />
        </linearGradient>
      </defs>

      <path className="stem" d="M100 310 C 96 260, 108 220, 100 175 S 98 130, 100 112" />
      <path className="thorn t1" d="M99 250 l-9 -6 l10 1 z" />
      <path className="thorn t2" d="M102 205 l9 -5 l-9 7 z" />
      <path className="leaf l1" d="M100 230 C 70 225, 50 205, 46 185 C 70 188, 92 205, 100 230 Z" />
      <path className="leaf l2" d="M101 190 C 130 186, 150 166, 155 146 C 130 150, 108 168, 101 190 Z" />

      <g className="bloom">
        <path className="p p1" fill="url(#petalDark)" d="M100 118 C 60 118, 46 88, 56 62 C 70 74, 86 84, 100 86 Z" />
        <path className="p p2" fill="url(#petalDark)" d="M100 118 C 140 118, 154 88, 144 62 C 130 74, 114 84, 100 86 Z" />
        <path className="p p3" fill="url(#petal)" d="M100 120 C 66 122, 58 92, 70 70 C 82 52, 118 52, 130 70 C 142 92, 134 122, 100 120 Z" />
        <path className="p p4" fill="url(#petalDark)" d="M78 74 C 82 52, 98 44, 108 50 C 96 56, 90 66, 92 80 Z" />
        <path className="p p5" fill="url(#petal)" d="M122 74 C 118 54, 104 46, 94 52 C 108 58, 112 68, 110 82 Z" />
        <path className="p p6" fill="url(#petalDark)" d="M90 82 C 88 66, 98 58, 106 62 C 112 66, 110 78, 100 84 C 96 80, 94 80, 90 82 Z" />
        <path className="p p7" fill="url(#petal)" d="M70 96 C 78 110, 92 116, 100 116 C 108 116, 122 110, 130 96 C 120 104, 80 104, 70 96 Z" />
      </g>
    </svg>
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

.rose-wrap { position: relative; z-index: 2; display: grid; place-items: center; width: 100%; }
.rose {
  width: min(70vw, 360px); height: auto; overflow: visible;
  animation: roseGrow 3.6s cubic-bezier(.22,1,.36,1) both, sway 5s ease-in-out 3.6s infinite;
  transform-origin: 50% 100%;
  filter: drop-shadow(0 0 40px rgba(255, 77, 109, .35));
}
@keyframes roseGrow { 0% { transform: scale(.15); opacity: 0; } 15% { opacity: 1; } 100% { transform: scale(1.35); } }
@keyframes sway { 0%,100% { transform: scale(1.35) rotate(-1.5deg); } 50% { transform: scale(1.35) rotate(1.5deg); } }

.stem { fill: none; stroke: #2d6a4f; stroke-width: 6; stroke-linecap: round;
  stroke-dasharray: 220; stroke-dashoffset: 220; animation: draw 1.4s ease-out .1s forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
.thorn { fill: #2d6a4f; opacity: 0; animation: pop .4s ease-out 1.2s forwards; }
.leaf { fill: url(#leaf); transform-box: fill-box; transform: scale(0); opacity: 0; }
.l1 { transform-origin: 100% 100%; animation: pop .7s cubic-bezier(.34,1.56,.64,1) .9s forwards; }
.l2 { transform-origin: 0% 100%; animation: pop .7s cubic-bezier(.34,1.56,.64,1) 1.15s forwards; }
.bloom .p { transform-box: fill-box; transform-origin: 50% 100%; transform: scale(0); opacity: 0;
  animation: bloom .9s cubic-bezier(.34,1.56,.64,1) forwards; }
.p1 { animation-delay: 1.4s !important; } .p2 { animation-delay: 1.5s !important; }
.p3 { animation-delay: 1.65s !important; } .p4 { animation-delay: 1.85s !important; }
.p5 { animation-delay: 1.95s !important; } .p6 { animation-delay: 2.1s !important; }
.p7 { animation-delay: 2.25s !important; }
@keyframes pop { to { transform: scale(1); opacity: 1; } }
@keyframes bloom { 0% { transform: scale(0) rotate(-8deg); opacity: 0; } 100% { transform: scale(1) rotate(0); opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
  .hearts { display: none; }
}
`
