import { Award, HeartHandshake, MapPin, ShieldPlus } from 'lucide-react'
const items = [
  [Award, 'Reputação reconhecida', 'Nota máxima atribuída pelos próprios pacientes no Google.'],
  [ShieldPlus, 'Atenção à saúde bucal', 'Foco no bem-estar e na preservação do seu sorriso.'],
  [HeartHandshake, 'Cuidado individualizado', 'Cada pessoa é ouvida e atendida de forma única.'],
  [MapPin, 'Fácil de encontrar e contatar', 'Telefone direto, atendimento de segunda a sexta e endereço na Vila Aurora.'],
] as const
export default function BenefitsSection() {
  return (
    <section id="diferenciais" className="bg-sand/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-xl font-display text-3xl font-semibold leading-tight sm:text-4xl">Por que escolher a Exata Odontologia?</h2>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {items.map(([Icon, t, d]) => (
            <div key={t} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper text-terra shadow-soft"><Icon size={22} /></span>
              <div><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-ink/70">{d}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
