import { Phone } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustSection from './components/TrustSection'
import SpecialtySection from './components/SpecialtySection'
import BenefitsSection from './components/BenefitsSection'
import LocationSection from './components/LocationSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { clinic } from './data/clinic'
export default function App() {
  return (
    <>
      <Header /><main><Hero /><TrustSection /><SpecialtySection /><BenefitsSection /><LocationSection /><ContactSection /></main><Footer />
      <a href={clinic.phoneHref} aria-label="Ligar para a clínica" className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-2 rounded-full bg-terra py-3.5 font-semibold text-white shadow-soft md:hidden"><Phone size={18} />Ligar agora</a>
    </>
  )
}
