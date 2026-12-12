import { clinic } from '../data/clinic'
export default function Footer() {
  return (
    <footer className="bg-ink px-5 pb-28 pt-12 text-paper/80 md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-6 text-sm md:grid-cols-3">
        <div><p className="font-display text-xl text-paper">{clinic.name}</p></div>
        <address className="not-italic">{clinic.street}<br />{clinic.complement}<br />{clinic.district} — {clinic.city}<br /><a href={clinic.mapsLink} target="_blank" rel="noopener noreferrer" className="underline hover:text-paper">Abrir no Google Maps</a></address>
        <div><a href={clinic.phoneHref} className="hover:text-paper">{clinic.phone}</a><br />{clinic.hoursSummary}<br />Sábado e domingo: fechado</div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-paper/15 pt-5 text-xs text-paper/55">© {new Date().getFullYear()} {clinic.name}. Todos os direitos reservados. Página de demonstração.</p>
    </footer>
  )
}
