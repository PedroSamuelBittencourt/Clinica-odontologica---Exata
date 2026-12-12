// Dados da clínica. Edite aqui para atualizar o site inteiro.
const address = 'Rua Francisco Nascente, 128, Vila Aurora, Goiânia - GO, 74403-280'
const q = encodeURIComponent(`Exata Odontologia, ${address}`)
export const clinic = {
  name: 'Exata Odontologia',
  phone: '(62) 3291-2440',
  phoneHref: 'tel:+556232912440',
  street: 'Rua Francisco Nascente, 128',
  complement: 'Sobreloja do Supermercado Renascer',
  district: 'Vila Aurora',
  city: 'Goiânia/GO',
  cep: '74403-280',
  rating: '5,0',
  reviews: 607,
  // Dado público identificado; não é atualizado em tempo real. Confira antes de publicar.
  ratingNote: 'Dados públicos identificados no Google. Podem variar com o tempo.',
  mapsLink: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  mapsEmbed: `https://www.google.com/maps?q=${q}&output=embed`,
  hoursSummary: 'Segunda a sexta, 9h–12h e 13h–19h',
}
export const hours: [string, string][] = [
  ['Segunda a sexta', '9:00 – 12:00 e 13:00 – 19:00'],
  ['Sábado', 'Fechado'],
  ['Domingo', 'Fechado'],
]
