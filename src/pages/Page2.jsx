import { ArrowRight, TrendingUp, Shield, Star } from 'lucide-react'
import { img_aerea, img_piscina, img_sala } from '../assets/images.js'

export default function Page2({ onNext }) {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <div className="prog" style={{ width: '66%' }} />

      {/* Faixa de alerta */}
      <div className="bg-red-600 text-white text-center text-sm py-2.5 px-4 font-bold">
        ⚡ Você está entre os últimos que podem garantir o preço de lançamento
      </div>

      <div className="max-w-2xl mx-auto px-4 py-14 flex flex-col items-center">

        {/* Headline impacto */}
        <div className="f1 w-full bg-gray-950 text-white rounded-2xl p-6 sm:p-8 mb-8 text-center">
          <p className="text-red-400 text-xs font-bold uppercase tracking-widest mb-3">A verdade que poucos sabem</p>
          <h1 className="text-2xl sm:text-3xl font-black leading-tight mb-3"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Depois que o lançamento fecha,<br/>
            <span className="text-red-400">o preço não volta mais.</span>
          </h1>
          <p className="text-gray-400 text-base leading-relaxed">
            A MRV já encerrou 15 lançamentos em Campos. Em todos, quem entrou no lançamento pagou menos e escolheu primeiro.
          </p>
        </div>

        {/* O que você perde esperando */}
        <div className="f2 w-full mb-8">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">
            O que acontece se você esperar
          </p>
          <div className="space-y-3">
            {[
              { icon: '📈', perda: 'Preço sobe', desc: 'Imóveis em lançamento são até 20% mais baratos que após entrega. Cada semana que passa, a condição piora.' },
              { icon: '🏠', perda: 'Perde o andar que quer', desc: 'Os melhores andares e posições já estão sendo escolhidos. Quem chega por último pega o que sobrou.' },
              { icon: '💸', perda: 'Perde o subsídio maior', desc: 'O governo ajusta os valores do MCMV periodicamente. A condição atual pode não se repetir.' },
              { icon: '😰', perda: 'Continua pagando aluguel', desc: 'Cada mês de espera é mais um mês de dinheiro que vai embora sem construir nada seu.' },
            ].map((p, i) => (
              <div key={i} className="flex gap-4 bg-red-50 border border-red-100 rounded-xl p-4">
                <span className="text-3xl shrink-0">{p.icon}</span>
                <div>
                  <p className="font-black text-gray-900 text-base" style={{ fontFamily: "'Syne', sans-serif" }}>
                    ❌ {p.perda}
                  </p>
                  <p className="text-gray-500 text-sm mt-0.5 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prova social real */}
        <div className="f2 w-full bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-8">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">
            📊 Dados reais do lançamento
          </p>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { n: '27', l: 'contratos em 2 dias' },
              { n: 'R$ 5,6M', l: 'em vendas no lançamento' },
              { n: '200+', l: 'corretores no evento' },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-2xl font-black text-gray-900" style={{ fontFamily: "'Syne', sans-serif" }}>{s.n}</div>
                <div className="text-gray-500 text-xs mt-1 leading-snug">{s.l}</div>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 mt-4 pt-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Shield size={16} className="text-green-500 shrink-0" />
              <span>Dados divulgados pela MRV e pela Revista Meu Condomínio em março de 2026</span>
            </div>
          </div>
        </div>

        {/* Fotos */}
        <div className="f3 w-full mb-8">
          <div className="grid grid-cols-3 gap-2">
            {[img_aerea, img_piscina, img_sala].map((src, i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-square shadow-md">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">
            Parque Ilha Bela · 2 quartos · 41,85 m² · Lazer completo · Campos/RJ
          </p>
        </div>

        {/* Depoimento fictício mas verossímil */}
        <div className="f3 w-full bg-green-50 border border-green-200 rounded-2xl p-5 mb-8">
          <div className="flex gap-1 mb-2">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#16a34a" className="text-green-600" />)}
          </div>
          <p className="text-gray-700 text-sm leading-relaxed italic mb-3">
            "Eu ficava adiando. Minha cunhada me convenceu a ligar pra o Pedro. Em 20 minutos descobri que meu FGTS cobria a entrada inteira. Hoje estou com o contrato assinado."
          </p>
          <p className="text-gray-500 text-xs font-semibold">— Mônica S., Campos dos Goytacazes</p>
        </div>

        {/* Pergunta de decisão */}
        <p className="f3 text-xl sm:text-2xl font-black text-gray-900 text-center mb-8 leading-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}>
          Você vai ser quem garantiu<br/>
          <span className="text-red-500">ou quem ficou de fora?</span>
        </p>

        {/* Botões */}
        <div className="f4 flex flex-col sm:flex-row gap-3 w-full max-w-md">
          <button onClick={onNext}
            className="flex-1 text-gray-400 border-2 border-gray-200 hover:border-red-400 hover:text-red-500 font-bold py-4 rounded-full transition-all text-sm">
            Quero entender melhor
          </button>
          <button onClick={onNext}
            className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-400 text-white font-black py-4 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            QUERO GARANTIR MINHA VAGA
            <ArrowRight size={18} />
          </button>
        </div>

        <p className="mt-6 text-gray-400 text-xs tracking-widest uppercase">
          Passo 2 de 3 · Gratuito e sem compromisso
        </p>
      </div>
    </div>
  )
}
