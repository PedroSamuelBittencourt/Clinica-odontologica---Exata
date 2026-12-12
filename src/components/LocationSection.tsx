import { Clock, Navigation } from 'lucide-react'
import { clinic, hours } from '../data/clinic'
import { btnPrimary } from '../data/ui'
export default function LocationSection() {
  return (
    <section id="localizacao" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[.8fr_1.2fr] md:items-center">
      <div>
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Estamos esperando por você.</h2>
        <address className="mt-5 text-lg not-italic leading-relaxed text-ink/80">{clinic.street}<br />{clinic.complement}<br />{clinic.district} — {clinic.city} · CEP {clinic.cep}</address>
        <h3 className="mt-7 flex items-center gap-2 font-semibold"><Clock size={18} className="text-terra" />Horários de atendimento</h3>
        <dl className="mt-3 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white text-sm">
          {hours.map(([d, h]) => <div key={d} className="flex justify-between gap-4 px-4 py-2.5"><dt className="font-medium">{d}</dt><dd className="text-ink/70">{h}</dd></div>)}
        </dl>
        <a href={clinic.mapsLink} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-7`}><Navigation size={18} />Como chegar</a>
      </div>
      <iframe title="Mapa da Exata Odontologia" src={clinic.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-[2rem] border-0 shadow-soft md:h-[34rem]" />
    </section>
  )
}
