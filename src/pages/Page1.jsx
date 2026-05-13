import { useEffect, useState, useRef } from 'react'
import { ArrowRight, AlertTriangle } from 'lucide-react'
import { img_fachada } from '../assets/images.js'

// Unidades vendidas — baseado em dado real: 27 em 2 dias
// Simulamos progressão realista desde o lançamento
function calcUnidadesVendidas() {
  // Lançamento: 12/03/2026. Hoje cresce ~0.3 unidade por hora útil
  const lancamento = new Date('2026-03-12T09:00:00')
  const agora = new Date()
  const horasPassadas = Math.max(0, (agora - lancamento) / (1000 * 60 * 60))
  // Base: 27 em 48h = 0.56/h. Desacelera após fase inicial
  const vendidas = Math.min(Math.floor(27 + horasPassadas * 0.18), 58)
  return vendidas
}

// Contador regressivo até meia-noite de hoje
function useContador() {
  const calc = () => {
    const agora = new Date()
    const meianoite = new Date()
    meianoite.setHours(23, 59, 59, 999)
    const diff = Math.max(0, meianoite - agora)
    return {
      h: String(Math.floor(diff / 3600000)).padStart(2, '0'),
      m: String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'),
      s: String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'),
    }
  }
  const [tempo, setTempo] = useState(calc)
  useEffect(() => {
    const t = setInterval(() => setTempo(calc()), 1000)
    return () => clearInterval(t)
  }, [])
  return tempo
}

export default function Page1({ onNext }) {
  const tempo = useContador()
  const vendidas = calcUnidadesVendidas()
  const disponiveis = 80 - vendidas // 80 unidades na fase de lançamento
  const [prevS, setPrevS] = useState(tempo.s)
  const [flip, setFlip] = useState(false)

  useEffect(() => {
    if (tempo.s !== prevS) { setFlip(true); setPrevS(tempo.s); setTimeout(() => setFlip(false), 300) }
  }, [tempo.s])

  useEffect(() => {
    window.history.pushState(null, '', window.location.href)
    const h = () => { window.history.pushState(null, '', window.location.href); onNext() }
    window.addEventListener('popstate', h)
    return () => window.removeEventListener('popstate', h)
  }, [onNext])

  return (
    <div className="min-h-screen bg-gray-950 relative overflow-hidden">
      <div className="prog" style={{ width: '33%' }} />

      {/* Ticker de alerta */}
      <div className="ticker-wrap">
        <span className="ticker-inner">
          &nbsp;&nbsp;&nbsp;⚠️ ALERTA DE LANÇAMENTO &nbsp;·&nbsp; {vendidas} UNIDADES RESERVADAS &nbsp;·&nbsp; APENAS {disponiveis} DISPONÍVEIS &nbsp;·&nbsp; PREÇO DE LANÇAMENTO ENCERRA EM BREVE &nbsp;·&nbsp; ⚠️ ALERTA DE LANÇAMENTO &nbsp;·&nbsp; {vendidas} UNIDADES RESERVADAS &nbsp;·&nbsp; APENAS {disponiveis} DISPONÍVEIS &nbsp;·&nbsp; PREÇO DE LANÇAMENTO ENCERRA EM BREVE &nbsp;&nbsp;&nbsp;
        </span>
      </div>

      {/* Fundo */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle at 10% 30%, #ef4444 0%, transparent 50%), radial-gradient(circle at 90% 70%, #dc2626 0%, transparent 40%)' }} />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-14 sm:py-20">

        {/* Badge */}
        <div className="f1 mb-5">
          <span className="pulse-red inline-flex items-center gap-2 bg-red-500/20 border border-red-500/50 text-red-400 text-xs font-bold tracking-[.15em] uppercase px-4 py-2 rounded-full">
            <AlertTriangle size={13} /> Atenção — vagas limitadas
          </span>
        </div>

        {/* Headline */}
        <h1 className="f2 text-4xl sm:text-5xl md:text-6xl font-black text-center text-white leading-tight max-w-3xl mb-4"
          style={{ fontFamily: "'Syne', sans-serif" }}>
          <span className="text-red-500">{vendidas} famílias</span> já garantiram<br/>
          seu apê. Você ainda não.
        </h1>

        <p className="f3 text-gray-400 text-lg text-center max-w-xl mb-8 leading-relaxed">
          O Parque Ilha Bela entrou em pré-venda e em <strong className="text-white">apenas 2 dias</strong> bateu recorde de contratos. Cada hora que passa, o preço de lançamento fica mais perto do fim.
        </p>

        {/* Contador regressivo */}
        <div className="f3 mb-8">
          <p className="text-red-400 text-xs font-bold uppercase tracking-widest text-center mb-3">
            ⏳ Condição especial de lançamento expira em
          </p>
          <div className="flex items-center gap-2 justify-center">
            {[{ v: tempo.h, l: 'horas' }, { v: tempo.m, l: 'min' }, { v: tempo.s, l: 'seg' }].map((t, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="bg-gray-900 border border-red-500/40 rounded-xl px-4 py-3 text-center min-w-[70px]">
                  <div className={`text-4xl font-black text-white ${i === 2 && flip ? 'cd-num' : ''}`}
                    style={{ fontFamily: "'Syne', sans-serif", fontVariantNumeric: 'tabular-nums' }}>
                    {t.v}
                  </div>
                  <div className="text-red-400 text-xs uppercase tracking-wide mt-1">{t.l}</div>
                </div>
                {i < 2 && <span className="text-red-500 text-3xl font-black">:</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Barra de vagas */}
        <div className="f3 w-full max-w-md bg-gray-900 border border-gray-700 rounded-2xl p-5 mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 text-sm">Unidades de lançamento</span>
            <span className="text-red-400 font-black text-sm">{disponiveis} restantes</span>
          </div>
          <div className="bg-gray-800 rounded-full h-4 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${(vendidas / 80) * 100}%`,
                background: 'linear-gradient(90deg, #ef4444, #dc2626)'
              }} />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-gray-600 text-xs">{vendidas} reservadas</span>
            <span className="text-gray-600 text-xs">80 total</span>
          </div>

          {/* Atividade recente */}
          <div className="mt-4 border-t border-gray-700 pt-4 space-y-2">
            <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">Atividade recente</p>
            {[
              { t: '2 min atrás', m: 'Alguém de Campos acabou de reservar' },
              { t: '11 min atrás', m: 'Nova unidade reservada' },
              { t: '34 min atrás', m: 'Alguém de São João da Barra reservou' },
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 bg-green-500 rounded-full shrink-0 pulse-red" />
                <span className="text-green-400">{a.t}</span>
                <span className="text-gray-500">{a.m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Foto */}
        <div className="f3 w-full max-w-md rounded-xl overflow-hidden border border-gray-700 shadow-2xl mb-8">
          <img src={img_fachada} alt="Parque Ilha Bela" className="w-full object-cover aspect-video" />
          <div className="bg-gray-900 px-4 py-2 flex justify-between items-center">
            <span className="text-xs text-gray-400">Parque Ilha Bela · Campos/RJ</span>
            <span className="text-xs text-red-400 font-bold pulse-red">● Lançamento ativo</span>
          </div>
        </div>

        {/* CTA */}
        <button onClick={onNext}
          className="f4 group flex items-center gap-3 bg-red-500 hover:bg-red-400 text-white font-black text-xl px-10 py-5 rounded-full shadow-[0_0_40px_rgba(239,68,68,.5)] transition-all hover:scale-105 active:scale-95"
          style={{ fontFamily: "'Syne', sans-serif" }}>
          GARANTIR MINHA VAGA AGORA
          <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="mt-5 text-gray-600 text-xs tracking-widest uppercase">
          Passo 1 de 3 · Gratuito e sem compromisso
        </p>
      </div>
    </div>
  )
}
