import { Phone, Star } from 'lucide-react'
import { clinic } from '../data/clinic'
import { images } from '../data/images'
import { btnGhost, btnPrimary } from '../data/ui'
export default function Hero() {
  return (
    <section id="topo" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[1.1fr_.9fr] md:py-20">
      <div className="hero-in">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-sand px-3.5 py-1.5 text-sm font-medium">
          <Star size={15} className="fill-terraSoft text-terraSoft" />{clinic.rating} no Google · mais de 600 avaliações públicas
        </p>
        <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Seu sorriso merece cuidado e atenção especializada.</h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/75">Na Exata Odontologia, você encontra atendimento odontológico com foco na saúde, no cuidado e no bem-estar do seu sorriso.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={clinic.phoneHref} className={btnPrimary}><Phone size={18} />Agendar pelo telefone</a>
          <a href="#especialidade" className={btnGhost}>Conheça a clínica</a>
        </div>
      </div>
      <figure className="relative mx-auto w-full max-w-md">
        <div className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-sand" aria-hidden />
        <img src={images.hero.src} alt={images.hero.alt} width={512} height={512} fetchPriority="high" className="relative aspect-square w-full rounded-[2rem] object-cover shadow-soft" />
      </figure>
    </section>
  )
}
