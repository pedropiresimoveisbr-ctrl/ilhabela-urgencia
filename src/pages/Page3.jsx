import { useState, useEffect } from 'react'
import { ChevronDown, Phone, AlertTriangle } from 'lucide-react'
import FormularioLead from '../components/FormularioLead.jsx'
import {
  img_fachada, img_aerea, img_piscina, img_salao,
  img_playground, img_sala, img_quarto, img_privativa, img_fitness
} from '../assets/images.js'

const GALERIA = [
  { src: img_fachada,    label: 'Fachada / Portaria 24h' },
  { src: img_aerea,      label: 'Vista aérea do complexo' },
  { src: img_piscina,    label: 'Piscinas adulto e infantil' },
  { src: img_salao,      label: 'Salão de festas gourmet' },
  { src: img_playground, label: 'Playground' },
  { src: img_fitness,    label: 'Espaço funcional' },
  { src: img_sala,       label: 'Sala e cozinha' },
  { src: img_quarto,     label: 'Quarto casal' },
  { src: img_privativa,  label: 'Area privativa' },
]

const FAQ = [
  { q: 'Ainda tem unidades disponíveis?', a: 'Sim, mas as vagas com preço de lançamento são limitadas. O consultor Pedro confirma a disponibilidade em tempo real assim que você entrar em contato.' },
  { q: 'Preciso assinar alguma coisa agora?', a: 'Não. O primeiro passo é a simulação gratuita — você descobre as condições sem nenhum compromisso. A decisão é sua.' },
  { q: 'E se eu não tiver entrada?', a: 'A entrada pode ser paga com FGTS, subsídio do governo ou parcelada durante a obra. Muita gente compra sem tirar nada do bolso.' },
  { q: 'O preço realmente vai subir?', a: 'Sim. Após a fase de lançamento, o valor do imóvel aumenta conforme o andamento da obra. Quem entra agora paga o menor preço possível.' },
  { q: 'Em quanto tempo consigo fechar?', a: 'Com a documentação certa, é possível assinar o contrato em poucos dias. Pedro orienta todo o processo.' },
]

function useContador() {
  const calc = () => {
    const meianoite = new Date()
    meianoite.setHours(23, 59, 59, 999)
    const diff = Math.max(0, meianoite - new Date())
    return {
      h: String(Math.floor(diff / 3600000)).padStart(2,'0'),
      m: String(Math.floor((diff % 3600000) / 60000)).padStart(2,'0'),
      s: String(Math.floor((diff % 60000) / 1000)).padStart(2,'0'),
    }
  }
  const [t, setT] = useState(calc)
  useEffect(() => { const i = setInterval(() => setT(calc()), 1000); return () => clearInterval(i) }, [])
  return t
}

function calcVendidas() {
  const lancamento = new Date('2026-03-12T09:00:00')
  const horas = Math.max(0, (new Date() - lancamento) / 3600000)
  return Math.min(Math.floor(27 + horas * 0.18), 58)
}

const WPP_SVG = (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

export default function Page3() {
  const [faqAberta, setFaqAberta] = useState(null)
  const [lightbox, setLightbox]   = useState(null)
  const tempo = useContador()
  const vendidas = calcVendidas()
  const disponiveis = 80 - vendidas

  useEffect(() => {
    const h = e => {
      if (lightbox === null) return
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox(i => (i + 1) % GALERIA.length)
      if (e.key === 'ArrowLeft')  setLightbox(i => (i - 1 + GALERIA.length) % GALERIA.length)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [lightbox])

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <div className="prog" style={{ width: '100%' }} />

      <div className="sticky top-0 z-50 bg-red-600 text-white py-2 px-4 text-center text-sm font-bold flex items-center justify-center gap-3 flex-wrap">
        <AlertTriangle size={14} className="shrink-0" />
        <span>Apenas <strong>{disponiveis} vagas</strong> com preco de lancamento</span>
        <span className="bg-red-800 rounded px-2 py-0.5 font-black" style={{fontVariantNumeric:'tabular-nums'}}>
          {tempo.h}:{tempo.m}:{tempo.s}
        </span>
      </div>

      <section className="bg-gray-950 py-14 px-4 text-center">
        <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Ultima etapa · Garanta sua vaga</p>
        <h1 className="font-black text-3xl sm:text-4xl text-white leading-tight mb-4 max-w-2xl mx-auto"
          style={{ fontFamily: "'Syne', sans-serif" }}>
          Voce chegou ate aqui.<br/>
          <span className="text-red-400">Nao deixe para depois.</span>
        </h1>
        <p className="text-gray-400 text-base max-w-lg mx-auto mb-7 leading-relaxed">
          Parque Ilha Bela · 2 quartos · 41,85 m2 · Lazer completo · Minha Casa Minha Vida
        </p>
        <a href="#formulario"
          className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-400 text-white font-black text-lg px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-all"
          style={{ fontFamily: "'Syne', sans-serif" }}>
          <Phone size={18} /> GARANTIR MINHA VAGA
        </a>
      </section>

      <section className="py-10 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-bold text-red-500 uppercase tracking-widest text-center mb-6">O que voce garante reservando hoje</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: '🏷️', t: 'Preco de lancamento', d: 'O menor preco possivel — congelado no momento da reserva.' },
              { icon: '🎯', t: 'Escolha da unidade', d: 'Voce escolhe o andar, a posicao e a vista antes de todo mundo.' },
              { icon: '💰', t: 'Condicoes especiais', d: 'FGTS + subsidio + entrada parcelada — combinacao exclusiva do lancamento.' },
            ].map((c, i) => (
              <div key={i} className="bg-red-50 border border-red-100 rounded-xl p-5 text-center">
                <div className="text-3xl mb-3">{c.icon}</div>
                <p className="font-black text-gray-900 text-base mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>{c.t}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 px-4 bg-gray-950">
        <div className="max-w-xl mx-auto">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 text-sm">Vagas de lancamento ocupadas</span>
            <span className="text-red-400 font-black">{disponiveis} restantes</span>
          </div>
          <div className="bg-gray-800 rounded-full h-5 overflow-hidden">
            <div className="h-full rounded-full" style={{ width:`${(vendidas/80)*100}%`, background:'linear-gradient(90deg,#ef4444,#dc2626)' }} />
          </div>
          <div className="flex justify-between mt-2 text-xs">
            <span className="text-gray-600">{vendidas} reservadas</span>
            <span className="text-gray-600">80 unidades de lancamento</span>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-black text-2xl text-gray-900 text-center mb-7" style={{ fontFamily: "'Syne', sans-serif" }}>
            O que voce vai ter
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {GALERIA.map((g, i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-[4/3] cursor-zoom-in relative group shadow-md"
                onClick={() => setLightbox(i)}>
                <img src={g.src} alt={g.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-2 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-[10px] font-medium">{g.label}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-3">Imagens ilustrativas. Material liberado em 19/02/2026.</p>
        </div>
      </section>

      <section className="py-12 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-black text-2xl text-gray-900 text-center mb-7" style={{ fontFamily: "'Syne', sans-serif" }}>
            Duvidas rapidas
          </h2>
          <div className="space-y-2">
            {FAQ.map((f, i) => (
              <div key={i} className="bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                <button className="w-full flex justify-between items-center px-4 py-4 text-left font-bold text-gray-800 text-sm"
                  onClick={() => setFaqAberta(faqAberta === i ? null : i)}>
                  {f.q}
                  <ChevronDown size={17} className={`text-red-500 shrink-0 ml-2 transition-transform ${faqAberta === i ? 'rotate-180' : ''}`} />
                </button>
                {faqAberta === i && (
                  <div className="px-4 pb-4 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-3">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="formulario" className="py-12 px-4 bg-gray-950">
        <div className="max-w-xl mx-auto">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 text-center">
            <p className="text-red-400 font-bold text-sm flex items-center justify-center gap-2">
              <AlertTriangle size={16} />
              Apenas {disponiveis} vagas com preco de lancamento · {tempo.h}:{tempo.m}:{tempo.s}
            </p>
          </div>
          <h2 className="font-black text-2xl sm:text-3xl text-white text-center mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
            Garanta sua vaga agora
          </h2>
          <p className="text-gray-400 text-center text-sm mb-7">Consultor Pedro entra em contato em ate 1h via WhatsApp</p>
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">
            <FormularioLead funil="parque-ilhabela-urgencia" />
          </div>
          <p className="text-gray-600 text-xs text-center mt-4">Seus dados estao seguros. Nao fazemos spam.</p>
        </div>
      </section>

      <footer className="bg-black text-white/40 text-xs text-center py-6 px-4">
        <p className="text-white/70 font-bold text-sm mb-1">Parque Ilha Bela · Campos dos Goytacazes</p>
        <p>Consultor Pedro · Av. Presidente Vargas, 447 - Parque Pecuaria</p>
        <p className="mt-2 text-white/25">Imagens ilustrativas. Sujeito a analise de credito. Material destinado exclusivamente a divulgacao do produto.</p>
      </footer>

      <a href="https://wa.me/5522998381805?text=Ola%20Pedro!%20Vi%20que%20as%20vagas%20estao%20acabando%20e%20quero%20garantir%20a%20minha%20no%20Parque%20Ilha%20Bela!"
        target="_blank" rel="noopener"
        className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
        {WPP_SVG}
      </a>

      {lightbox !== null && (
        <div className="fixed inset-0 bg-black/95 z-[500] flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-5 text-white text-4xl leading-none" onClick={() => setLightbox(null)}>x</button>
          <button className="absolute left-3 top-1/2 -translate-y-1/2 text-white text-5xl px-3 opacity-60 hover:opacity-100"
            onClick={e => { e.stopPropagation(); setLightbox(i => (i - 1 + GALERIA.length) % GALERIA.length) }}>&#8249;</button>
          <img src={GALERIA[lightbox].src} alt={GALERIA[lightbox].label}
            className="max-w-[92vw] max-h-[85vh] rounded-xl object-contain"
            onClick={e => e.stopPropagation()} />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-white text-5xl px-3 opacity-60 hover:opacity-100"
            onClick={e => { e.stopPropagation(); setLightbox(i => (i + 1) % GALERIA.length) }}>&#8250;</button>
          <p className="absolute bottom-4 text-white/50 text-sm">{GALERIA[lightbox].label}</p>
        </div>
      )}
    </div>
  )
}
