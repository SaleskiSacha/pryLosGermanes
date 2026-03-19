import { useState } from 'react'
import { GIGS } from '../data/data'

function GigRow({ gig }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        grid items-center gap-6 py-7
        border-b border-white/10 transition-all duration-200
        ${hovered ? 'pl-5' : 'pl-0'}
      `}
      style={{ gridTemplateColumns: '160px 1fr 160px 120px' }}
    >
      <span className="font-mono-sp text-[12px] tracking-[2px] text-(--accent)">
        {gig.date}
      </span>

      <div>
        <p className="font-bebas text-[28px] tracking-wide text-[#f0ece4]">
          {gig.venue}
        </p>
        <p className="text-[13px] text-[#5a5a5a] mt-1">
          {gig.city}
        </p>
      </div>

      <span className="inline-flex items-center gap-2 font-mono-sp text-[9px] tracking-[2px] text-[#5a5a5a] border border-white/10 px-3 py-1.5 self-start mt-1">
        <span className="w-[5px] h-[5px] rounded-full bg-green-400 inline-block" />
        {gig.status}
      </span>

      <span className={`font-mono-sp text-[10px] tracking-[2px] transition-colors duration-200 ${hovered ? 'text-[#f0ece4]' : 'text-[#5a5a5a]'}`}>
        {hovered ? 'ENTRADAS →' : 'INFO'}
      </span>
    </div>
  )
}

export default function Gigs() {
  return (
    <section id="fechas" className="px-10 py-32 bg-[#0d0d0d]">
      <div className="max-w-[1200px] mx-auto">

        <div className="mb-12">
          <p className="font-mono-sp text-[10px] tracking-[4px] text-(--accent) mb-4">
            02 / AGENDA
          </p>
          <h2 className="font-bebas text-[56px] tracking-wide text-[#f0ece4]">
            PRÓXIMAS FECHAS
          </h2>
        </div>

        {GIGS.map((g, i) => <GigRow key={i} gig={g} />)}
      </div>
    </section>
  )
}