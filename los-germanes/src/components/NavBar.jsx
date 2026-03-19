import { useState, useEffect } from 'react'

const LINKS = ['TRACKS', 'FECHAS', 'NOSOTROS', 'CONTACTO']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-50
      flex items-center justify-between
      px-10 py-5
      transition-all duration-300
      ${scrolled
        ? 'bg-[#080808]/90 backdrop-blur-md border-b border-white/10'
        : 'bg-transparent border-b border-transparent'}
    `}>
      {/* Logo */}
      <span className="font-bebas text-[22px] tracking-[4px] text-(--accent)">
        LOS GERMAN'S
      </span>

      {/* Links */}
      <div className="flex gap-8">
        {LINKS.map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="font-mono-sp text-[11px] tracking-[2px] text-[#5a5a5a] hover:text-[#f0ece4] transition-colors duration-200"
          >
            {link}
          </a>
        ))}
      </div>
    </nav>
  )
}