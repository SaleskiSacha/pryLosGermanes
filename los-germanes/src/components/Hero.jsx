import { useState, useEffect } from 'react'

export default function Hero() {
  const [tick, setTick] = useState(0)

  // Actualiza el tick cada 80ms para animar el EQ
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 80)
    return () => clearInterval(iv)
  }, [])

  const bars = Array.from({ length: 32 }, (_, i) =>
    20 + Math.abs(Math.sin(tick * 0.08 + i * 0.45)) * 80
  )

  return (
    <section className="relative min-h-screen flex flex-col justify-end px-10 pb-16 overflow-hidden">

      {/* Grid de fondo */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Línea acento arriba */}
      <div className="absolute top-0 left-0 right-0 h-0.75 bg-(--accent)" />

      {/* Equalizador animado */}
      <div className="absolute bottom-0 left-0 right-0 h-30 flex items-end gap-0.5 px-10 opacity-20 pointer-events-none">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 transition-all duration-75"
            style={{
              height: `${h}%`,
              background: 'linear-gradient(to top, var(--accent), var(--accent2))',
            }}
          />
        ))}
      </div>

      {/* Contenido principal */}
      <div className="relative z-10">
        <p className="font-mono-sp text-[11px] tracking-[6px] text-(--accent) mb-4">
          B2B · TECH HOUSE · CÓRDOBA, AR
        </p>

        <h1
          className="font-bebas leading-[0.88] tracking-tight text-[#f0ece4]"
          style={{
            fontSize: 'clamp(80px, 16vw, 200px)',
            textShadow: '3px 0 0 rgba(255,61,31,0.4), -3px 0 0 rgba(232,255,71,0.2)',
          }}
        >
          LOS<br />
          <span className="text-(--accent)">GERMAN'S</span>
        </h1>

        <div className="flex items-center gap-6 mt-8">
          <div className="w-12 h-px bg-(--accent)" />
          <span className="font-mono-sp text-[11px] tracking-[3px] text-[#5a5a5a]">
            DOS GERMANES. UN SISTEMA.
          </span>
        </div>

        {/* Botones */}
        <div className="flex gap-4 mt-10">
          <a
            href="#fechas"
            className="px-8 py-3 font-mono-sp text-[11px] tracking-[2px] text-black bg-(--accent) border border-(--accent) hover:bg-transparent hover:text-(--accent) transition-all duration-200"
          >
            VER FECHAS
          </a>
          <a
            href="#contacto"
            className="px-8 py-3 font-mono-sp text-[11px] tracking-[2px] text-[#f0ece4] border border-white/20 hover:border-white/60 transition-all duration-200"
          >
            BOOKING
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute right-10 bottom-16 z-10 flex flex-col items-center gap-2">
        <span className="font-mono-sp text-[9px] tracking-[3px] text-[#5a5a5a] [writing-mode:vertical-rl]">
          SCROLL
        </span>
        <div className="w-px h-14" style={{ background: 'linear-gradient(to bottom, #5a5a5a, transparent)' }} />
      </div>
    </section>
  )
}