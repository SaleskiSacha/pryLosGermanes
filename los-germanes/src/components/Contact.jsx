import { useState } from 'react'

const inputClass = `
  w-full px-4 py-3 bg-[#171717] border border-white/10
  text-[#f0ece4] text-[14px] outline-none
  focus:border-(--accent) transition-colors duration-200
`

export default function Contact() {
  const [sent, setSent]   = useState(false)
  const [form, setForm]   = useState({ nombre: '', venue: '', fecha: '', mensaje: '' })

  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contacto" className="px-10 py-32 bg-[#0d0d0d] border-t border-white/10">
      <div className="max-w-300 mx-auto grid grid-cols-2 gap-20">

        {/* Izquierda */}
        <div>
          <p className="font-mono-sp text-[10px] tracking-[4px] text-(--accent) mb-4">
            04 / CONTACTO
          </p>
          <h2 className="font-bebas text-[64px] leading-[0.9] text-[#f0ece4] mb-8">
            RESERVÁ<br />TU FECHA
          </h2>
          <p className="text-[15px] leading-[1.8] text-[#f0ece4]/60 max-w-85 mb-12">
            Para bookings, consultas de prensa o colaboraciones, completá el formulario o escribinos directamente.
          </p>

          <div className="flex flex-col gap-5">
            {[
              { label: 'EMAIL',     value: 'booking@losgermans.ar' },
              { label: 'INSTAGRAM', value: '@losgermans' },
              { label: 'CIUDAD',    value: 'Córdoba, Argentina' },
            ].map(c => (
              <div key={c.label} className="flex gap-4 items-baseline">
                <span className="font-mono-sp text-[9px] tracking-[2px] text-[#5a5a5a] min-w-20">
                  {c.label}
                </span>
                <span className="text-[14px] text-[#f0ece4]">{c.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Derecha */}
        <div>
          {sent ? (
            <div className="h-full flex flex-col justify-center gap-4">
              <h3 className="font-bebas text-[48px] text-(--accent)">MENSAJE ENVIADO</h3>
              <p className="text-[14px] text-[#5a5a5a]">Te respondemos en menos de 48 horas.</p>
              <button
                onClick={() => setSent(false)}
                className="mt-4 self-start px-7 py-3 border border-white/10 font-mono-sp text-[10px] tracking-[2px] text-[#5a5a5a] hover:text-[#f0ece4] hover:border-white/30 transition-all duration-200"
              >
                NUEVO MENSAJE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {[
                { key: 'nombre', label: 'TU NOMBRE', placeholder: 'Nombre del productor / venue' },
                { key: 'venue',  label: 'VENUE',     placeholder: 'Nombre del lugar' },
                { key: 'fecha',  label: 'FECHA',     placeholder: 'DD/MM/AAAA' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block font-mono-sp text-[9px] tracking-[2px] text-[#5a5a5a] mb-2">
                    {f.label}
                  </label>
                  <input
                    type="text"
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={set(f.key)}
                    required
                    className={inputClass}
                  />
                </div>
              ))}

              <div>
                <label className="block font-mono-sp text-[9px] tracking-[2px] text-[#5a5a5a] mb-2">
                  MENSAJE
                </label>
                <textarea
                  placeholder="Contanos sobre el evento, cantidad de horas de set, etc."
                  value={form.mensaje}
                  onChange={set('mensaje')}
                  required
                  rows={4}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="self-start px-8 py-4 bg-(--accent) text-black font-mono-sp text-[11px] tracking-[2px] hover:opacity-85 transition-opacity duration-200"
              >
                ENVIAR BOOKING →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}