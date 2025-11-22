"use client"

import { useEffect, useRef, useState } from "react"

interface Service {
  id: string
  title: string
  description: string
  icon: string
  color: string
}

const services: Service[] = [
  {
    id: "redes-sociais",
    title: "Gestão de Redes Sociais",
    description:
      "Transforme as suas redes sociais numa verdadeira mostra de clientes. Criamos publicações e campanhas que geram visibilidade, confiança e novos contactos todos os dias.",
    icon: "📱",
    color: "from-red-500/20 to-red-600/10",
  },
  {
    id: "trafego",
    title: "Gestão de Tráfego",
    description:
      "Chegue às pessoas certas, no momento certo. Fazemos campanhas na Meta e Google ou outras redes sociais focadas em atrair pessoas realmente interessadas no seu produto ou serviço.",
    icon: "📊",
    color: "from-purple-500/20 to-purple-600/10",
  },
  {
    id: "landing-pages",
    title: "Construção de Páginas de Captura",
    description:
      "Uma boa página pode ser o ponto de viragem entre perder um cliente ou ganhar uma venda. Criamos páginas rápidas, atrativas e pensadas para converter visitas em pedidos de orçamento, contactos e novas vendas.",
    icon: "🎯",
    color: "from-blue-500/20 to-blue-600/10",
  },
  {
    id: "email",
    title: "Email Marketing",
    description:
      "Mantenha-se na mente dos seus clientes. Automatizamos comunicações que fidelizam, aumentam o retorno e transformam antigos contactos em novas vendas.",
    icon: "💌",
    color: "from-cyan-500/20 to-cyan-600/10",
  },
  {
    id: "design",
    title: "Design Digital & Edição de Vídeo",
    description:
      "Deixa os seus conselhos com aspeto profissional. Criamos designs modernos e profissionais que reformam a credibilidade da sua empresa — desde banners e publicações a catálogos e apresentações.",
    icon: "🎨",
    color: "from-orange-500/20 to-orange-600/10",
  },
  {
    id: "automacoes",
    title: "Automações e Agentes de IA",
    description:
      "Poupe tempo e multiplique resultados com sistemas automáticos que respondem, agendam e seguem os seus contactos 24 horas por dia, 7 dias por semana — tudo em piloto automático.",
    icon: "🤖",
    color: "from-emerald-500/20 to-emerald-600/10",
  },
]

export default function Services() {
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
    <section id="servicos" className="py-24 bg-gradient-to-b from-[#f8fbff] to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-[#00d4ff]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-[#0052cc]/10 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl lg:text-5xl font-black text-[#001d4d] mb-4">O que fazemos pelos nossos clientes?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Serviços especializados para potenciar o seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group p-6 rounded-xl border border-[#00d4ff]/20 bg-gradient-to-br ${service.color} backdrop-blur hover:shadow-xl hover:border-[#00d4ff]/50 transition-all duration-500 cursor-pointer ${
                isInView ? "animate-in fade-in slide-in-from-bottom-4 duration-700" : ""
              }`}
              style={{
                animationDelay: isInView ? `${index * 100}ms` : "0ms",
              }}
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-[#001d4d] mb-3 group-hover:text-[#0052cc] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
              <button className="mt-4 text-[#0052cc] font-semibold hover:text-[#00d4ff] transition-colors flex items-center gap-2 text-sm group-hover:gap-3">
                Saber Mais <span>→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
