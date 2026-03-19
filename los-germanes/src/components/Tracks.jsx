import { useState } from 'react'
import { TRACKS } from '../data/data'

function TrackRow({ track, index, playing, onPlay }) {
  const [hovered, setHovered] = useState(false)
  const isPlaying = playing === track.id

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onPlay(isPlaying ? null : track.id)}
      className={`
        grid items-center gap-4 px-6 py-4.5
        border-b border-white/10 transition-colors duration-200
        ${isPlaying ? 'bg-(--accent)/5' : hovered ? 'bg-white/2' : 'bg-transparent'}
      `}
      style={{ gridTemplateColumns: '40px 1fr 80px 80px 80px 80px' }}
    >
      {/* Número / Play */}
      <span className={`font-mono-sp text-[11px] ${isPlaying ? 'text-(--accent)' : 'text-[#5a5a5a]'}`}>
        {isPlaying ? '▶' : String(index + 1).padStart(2, '0')}
      </span>

      {/* Título */}
      <span className={`font-medium text-[14px] ${isPlaying ? 'text-(--accent)' : 'text-[#f0ece4]'}`}>
        {track.title}
      </span>

      <span className="font-mono-sp text-[11px] text-[#5a5a5a]">{track.bpm} BPM</span>
      <span className="font-mono-sp text-[11px] text-[#5a5a5a]">{track.key}</span>
      <span className="font-mono-sp text-[11px] text-[#5a5a5a]">{track.duration}</span>

      {/* Badge de estado */}
      <span className={`
        font-mono-sp text-[9px] tracking-[1px] px-2 py-1 border text-center
        ${track.label === 'Unreleased'
          ? 'border-(--accent2) text-(--accent2)'
          : 'border-white/10 text-[#5a5a5a]'}
      `}>
        {track.label.toUpperCase()}
      </span>
    </div>
  )
}

export default function Tracks() {
  const [playing, setPlaying] = useState(null)

  return (
    <section id="tracks" className="px-10 py-32 max-w-300 mx-auto">

      <div className="mb-12">
        <p className="font-mono-sp text-[10px] tracking-[4px] text-(--accent) mb-4">
          01 / TRACKS
        </p>
        <h2 className="font-bebas text-[56px] tracking-wide text-[#f0ece4]">
          EL CATÁLOGO
        </h2>
      </div>

      {/* Cabecera de la tabla */}
      <div
        className="grid gap-4 px-6 pb-4 border-b border-white/20"
        style={{ gridTemplateColumns: '40px 1fr 80px 80px 80px 80px' }}
      >
        {['#', 'TÍTULO', 'BPM', 'CLAVE', 'DURACIÓN', 'ESTADO'].map(h => (
          <span key={h} className="font-mono-sp text-[9px] tracking-[2px] text-[#5a5a5a]">
            {h}
          </span>
        ))}
      </div>

      {TRACKS.map((t, i) => (
        <TrackRow key={t.id} track={t} index={i} playing={playing} onPlay={setPlaying} />
      ))}
    </section>
  )
}