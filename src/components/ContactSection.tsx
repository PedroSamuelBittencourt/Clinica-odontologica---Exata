import { Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import { btnLight } from '../data/ui'
export default function ContactSection() {
  return (
    <section id="contato" className="bg-terra py-20 text-white">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <h2 className="font-display text-3xl font-semibold sm:text-5xl">Vamos cuidar do seu sorriso?</h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-white/90">Entre em contato com a Exata Odontologia e saiba mais sobre os atendimentos.</p>
        <a href={clinic.phoneHref} className={`${btnLight} mt-8 text-lg`}><Phone size={20} />Ligar agora</a>
        <p className="mt-4 text-xl font-semibold">{clinic.phone}</p>
        <p className="mt-1 text-white/85">{clinic.hoursSummary}</p>
      </div>
    </section>
  )
}
