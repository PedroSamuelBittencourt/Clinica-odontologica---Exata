import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { clinic } from '../data/clinic'
const links = [['Reputação', '#reputacao'], ['Especialidade', '#especialidade'], ['Por que escolher', '#diferenciais'], ['Localização', '#localizacao']]
export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#topo" className="font-display text-xl font-semibold tracking-tight">Exata <span className="font-sans text-sm font-medium text-terra">Odontologia</span></a>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Principal">
          {links.map(([l, h]) => <a key={h} href={h} className="hover:text-terra">{l}</a>)}
          <a href={clinic.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-terra px-4 py-2 text-white hover:bg-[#9A4224]"><Phone size={15} />{clinic.phone}</a>
        </nav>
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="border-t border-ink/10 bg-paper px-5 pb-5 md:hidden" aria-label="Mobile">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-ink/10 py-3.5 font-medium">{l}</a>)}
          <a href={clinic.phoneHref} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-terra py-3.5 font-semibold text-white"><Phone size={18} />Ligar agora</a>
        </nav>
      )}
    </header>
  )
}
