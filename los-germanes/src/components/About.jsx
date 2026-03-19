const STATS = [
  { num: '2',   label: 'GERMANES EN CABINA', sub: 'b2b no-stop' },
  { num: '5+',  label: 'AÑOS ACTIVOS',       sub: 'en el under cordobés' },
  { num: '128', label: 'BPM PROMEDIO',       sub: 'rango tech house' },
  { num: '∞',   label: 'SETS GRABADOS',      sub: 'en clubs & raves' },
]

export default function About() {
  return (
    <section id="nosotros" className="px-10 py-32 max-w-300 mx-auto grid grid-cols-2 gap-20">

      {/* Texto */}
      <div>
        <p className="font-mono-sp text-[10px] tracking-[4px] text-(--accent) mb-6">
          00 / NOSOTROS
        </p>
        <h2 className="font-bebas text-[64px] leading-[0.9] tracking-wide text-[#f0ece4] mb-8">
          DOS<br />HERMANOS.<br />UN<br />IDIOMA.
        </h2>
        <p className="text-[15px] leading-[1.8] text-[#f0ece4]/60 max-w-105 mb-6">
          Germán y Germán —sí, se llaman igual— forman el dúo de b2b más denso de Córdoba.
          Criados en el under cordobés, a puro after y tech house. 
        </p>
        <p className="text-[15px] leading-[1.8] text-[#f0ece4]/60 max-w-105">
          No hay ego en la cabina: se turnan, se escuchan y construyen un ambiente musical increible
        </p>
      </div>

      {/* Stats */}
      <div className="flex flex-col justify-center">
        {STATS.map((s, i) => (
          <div
            key={i}
            className="flex items-center gap-8 py-7 border-b border-white/10"
          >
            <span className={`font-bebas text-[56px] leading-none min-w-25 ${i === 0 ? 'text-(--accent)' : 'text-[#f0ece4]'}`}>
              {s.num}
            </span>
            <div>
              <p className="font-mono-sp text-[11px] tracking-[2px] text-[#f0ece4]">
                {s.label}
              </p>
              <p className="text-[13px] text-[#5a5a5a] mt-1">
                {s.sub}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}