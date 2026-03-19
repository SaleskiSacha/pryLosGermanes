export default function Footer() {
  return (
    <footer className="px-10 py-10 border-t border-white/10 flex items-center justify-between">
      <span className="font-bebas text-[18px] tracking-[4px] text-[#5a5a5a]">
        LOS GERMAN'S
      </span>
      <span className="font-mono-sp text-[10px] tracking-[2px] text-[#5a5a5a]">
        © 2025 · CÓRDOBA, AR · TECH HOUSE
      </span>
      <div className="flex gap-6">
        {['IG', 'SC', 'RA'].map(s => (
          <span
            key={s}
            className="font-mono-sp text-[10px] tracking-[2px] text-[#5a5a5a] hover:text-(--accent) transition-colors duration-200"
          >
            {s}
          </span>
        ))}
      </div>
    </footer>
  )
}