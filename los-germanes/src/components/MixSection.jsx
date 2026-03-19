import { useState, useEffect } from 'react'

export default function MixSection() {
  const [tick, setTick]     = useState(0)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!active) return
    const iv = setInterval(() => setTick(t => t + 1), 60)
    return () => clearInterval(iv)
  }, [active])

  const bars = Array.from({ length: 64 }, (_, i) =>
    active
      ? 15 + Math.abs(Math.sin(tick * 0.12 + i * 0.38)) * 85
      : 20 + Math.sin(i * 0.6) * 15
  )

  return (
    <section className="px-10 py-32 max-w-[1200px] mx-auto">

      <div className="mb-12">
        <p className="font-mono-sp text-[10px] tracking-[4px] text-(--accent) mb-4">
          03 / SET
        </p>
        <h2 className="font-bebas text-[56px] tracking-wide text-[#f0ece4]">
          LAST MIX
        </h2>
      </div>

      <div className="border border-white/10 p-10 bg-[#111111]">

        {/* Waveform */}
        <div className="h-[100px] flex items-center gap-[1px] mb-8 overflow-hidden">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 transition-all duration-[60ms] ease-linear"
              style={{
                height: `${h}%`,
                background: active
                  ? (i < 20 ? '#5a5a5a' : 'var(--accent)')
                  : '#5a5a5a',
                opacity: active ? 1 : 0.4,
              }}
            />
          ))}
        </div>

        {/* Info + botón */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bebas text-[28px] tracking-wide text-[#f0ece4]">
              GERMAN'S B2B — FABRIKA MARCH 2025
            </p>
            <p className="font-mono-sp text-[11px] text-[#5a5a5a] mt-1">
              3H 42MIN · TECH HOUSE · 130 BPM AVG
            </p>
          </div>

          <button
            onClick={() => setActive(a => !a)}
            className={`
              w-14 h-14 rounded-full text-lg flex items-center justify-center
              border transition-all duration-200
              ${active
                ? 'bg-(--accent) border-(--accent) text-black'
                : 'bg-transparent border-white/20 text-[#f0ece4] hover:border-white/50'}
            `}
          >
            {active ? '⏸' : '▶'}
          </button>
        </div>
      </div>
    </section>
  )
}