import { Star } from 'lucide-react'
import { clinic } from '../data/clinic'
import { reviews } from '../data/reviews'
const Stars = ({ size = 18 }: { size?: number }) => <div className="flex gap-0.5" aria-label="5 estrelas">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={size} className="fill-terraSoft text-terraSoft" />)}</div>
export default function TrustSection() {
  return (
    <section id="reputacao">
      <div className="bg-ink py-16 text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Reputação construída por quem já foi atendido.</h2>
            <p className="mt-3 max-w-xl text-paper/75">{clinic.reviews} avaliações identificadas no Google, com nota máxima.</p>
          </div>
          <div className="rounded-3xl bg-paper px-8 py-6 text-ink shadow-soft">
            <p className="font-display text-5xl font-semibold">{clinic.rating} <span className="text-2xl text-ink/50">/ 5,0</span></p>
            <div className="mt-2 flex justify-center"><Stars size={20} /></div>
            <p className="mt-2 text-sm text-ink/65">{clinic.reviews} avaliações no Google</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <h3 className="font-display text-2xl font-semibold">O que pacientes escreveram</h3>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map(r => (
            <li key={r} className="flex flex-col justify-between rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
              <Stars size={16} />
              <blockquote className="mt-4 text-lg leading-snug">“{r}”</blockquote>
              <p className="mt-4 text-sm text-ink/55">Avaliação pública no Google</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-ink/55">{clinic.ratingNote}</p>
      </div>
    </section>
  )
}
