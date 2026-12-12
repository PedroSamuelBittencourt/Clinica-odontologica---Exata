import { clinic } from '../data/clinic'
import { btnPrimary } from '../data/ui'
const parts = [['Esmalte e dentina', 'Camadas externas que protegem o dente.'], ['Polpa', 'Parte interna, com nervos e vasos. É onde a endodontia atua.'], ['Raiz', 'Os canais da raiz são limpos e tratados para preservar o dente.']]
export default function SpecialtySection() {
  return (
    <section id="especialidade" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
      <div>
        <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">Cuidado especializado para preservar seu sorriso.</h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/75">A endodontia é a especialidade odontológica responsável pelo diagnóstico e tratamento de problemas que afetam a parte interna dos dentes, incluindo os tratamentos de canal.</p>
        <dl className="mt-7 space-y-4">
          {parts.map(([t, d]) => <div key={t} className="border-l-2 border-terraSoft pl-4"><dt className="font-semibold">{t}</dt><dd className="text-ink/70">{d}</dd></div>)}
        </dl>
        <a href={clinic.phoneHref} className={`${btnPrimary} mt-8`}>Entre em contato para saber mais</a>
      </div>
      <div className="mx-auto w-full max-w-sm rounded-[2rem] bg-sand p-8">
        <svg viewBox="0 0 200 240" role="img" aria-label="Ilustração simplificada de um dente: esmalte, polpa e raiz" className="w-full">
          <path d="M100 22c-22-14-62-10-68 28-4 26 10 40 16 70 5 28 6 82 20 82 12 0 10-48 32-48s20 48 32 48c14 0 15-54 20-82 6-30 20-44 16-70-6-38-46-42-68-28z" fill="#FCF9F5" stroke="#123B3F" strokeWidth="3" strokeLinejoin="round" />
          <path d="M100 74c-14 0-26 8-24 24 2 14 8 22 10 44 1 12 2 38 8 38s7-26 8-38c2-22 8-30 10-44 2-16-10-24-12-24z" fill="#E8845C" opacity=".85" />
          <path d="M100 74c0 40 0 96 0 106" stroke="#B4502D" strokeWidth="2" fill="none" />
        </svg>
      </div>
    </section>
  )
}
