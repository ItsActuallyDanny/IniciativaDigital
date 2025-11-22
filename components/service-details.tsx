"use client"

import { useState, useRef, useEffect } from "react"

interface ServiceDetail {
  title: string
  content: string
}

const serviceDetails: ServiceDetail[] = [
  {
    title: "Gestão de Redes Sociais",
    content:
      'Sabemos o quanto é desgastante tentar crescer nas redes, publicar sem estratégia e sentir que o esforço não traz resultados. Criamos conteúdo estratégico e anúncios que aumentam a alcance, a credibilidade e as vendas. A sua presença digital deixa de ser apenas "publicar por publicar" e passa a gerar resultados concretos.',
  },
  {
    title: "Gestão de Tráfego",
    content:
      "Anunciar sem uma estratégia é como conduzir com os olhos fechados. Na Iniciativa Digital, gerimos o seu tráfego com base em dados reais, estudos do público e segmentações que realmente têm intérpretes na sua qualificação de contatos e geração de leads, investindo com retorno. Nós trabalhamos com retorno em mente. Não apenas gasto em cliques.",
  },
  {
    title: "Construção de Páginas de Captura",
    content:
      "Uma boa página pode ser a diferença entre perder um cliente ou ganhar uma venda. Criamos páginas rápidas, atrativas e pensadas para converter visitantes em pedidos de orçamento, contactos e marcações. Todos os design profissional e comunicação simples e eficaz.",
  },
  {
    title: "Email Marketing",
    content:
      "Quantas vezes um cliente comprou uma vez e nunca mais voltou? Através de campanhas automáticas e mensagens personalizadas, ajudamos a manter a relação com os seus clientes. O resultado: mais fidelização, recomendações e novas vendas com os clientes antigos.",
  },
  {
    title: "Design Digital & Edição de Vídeo",
    content:
      "No digital, a primeira impressão é tudo. Tratamos da imagem e dos vídeos dos seus cursos e anúncios para que pareçam profissionais. O seu conteúdo ganha consistência visual e reforça a tua autoridade no mercado.",
  },
  {
    title: "Automações e Agentes de IA",
    content:
      "Imagine responder a todos os interessados em segundos, 24h por dia, com uma mensagem personalizada. Criamos automações inteligentes e agentes de IA que integram o seu WhatsApp, e-mail e site — poupando-lhe tempo e garantindo que nenhuma oportunidade se perde.",
  },
]

export default function ServiceDetails() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)
  const [isInView, setIsInView] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl font-black text-[#001d4d] mb-4">Serviços Prestados</h2>
          <p className="text-gray-600">Descubra em detalhe tudo o que oferecemos</p>
        </div>

        <div className="space-y-3">
          {serviceDetails.map((service, index) => (
            <div
              key={index}
              className={`border border-[#00d4ff]/20 rounded-lg overflow-hidden transition-all duration-300 ${
                isInView ? "animate-in fade-in duration-700" : ""
              }`}
              style={{
                animationDelay: isInView ? `${index * 50}ms` : "0ms",
              }}
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full p-6 bg-gradient-to-r from-[#f8fbff] to-white hover:from-[#f0f7ff] hover:to-[#f8fbff] transition-all duration-300 flex items-center justify-between group"
              >
                <h3 className="text-lg font-bold text-[#001d4d] text-left group-hover:text-[#0052cc] transition-colors">
                  {service.title}
                </h3>
                <span
                  className={`text-[#00d4ff] font-bold text-2xl transition-transform duration-300 ${
                    expandedIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ↑
                </span>
              </button>
              {expandedIndex === index && (
                <div className="px-6 pb-6 bg-white border-t border-[#00d4ff]/10 animate-in fade-in slide-in-from-top-2 duration-300">
                  <p className="text-gray-600 leading-relaxed">{service.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
