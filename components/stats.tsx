"use client"

import { useEffect, useRef, useState } from "react"

interface Stat {
  label: string
  value: string
  description: string
}

const stats: Stat[] = [
  {
    label: "Happy Clients",
    value: "+5",
    description: "Em projetos de marketing digital, automação e tráfego pago.",
  },
  {
    label: "Clientes Satisfeitos",
    value: "2.5K+",
    description: "Desde PMEs, marcas pessoais e infoprodutores de diversas áreas.",
  },
  {
    label: "Presença Digital Global",
    value: "🌍",
    description: "Projetos realizados a nível nacional e internacional (Europa e outros Continentes)",
  },
]

export default function Stats() {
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
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0052cc]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl font-black text-[#001d4d] mb-4">Quem Somos</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Somos uma agência de marketing digital focada em resultados reais — estratégia, criatividade e tecnologia ao
            serviço do seu crescimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-8 border border-[#00d4ff]/20 rounded-xl bg-gradient-to-br from-white to-[#f8fbff] hover:shadow-xl transition-all duration-500 ${
                isInView ? "animate-in fade-in slide-in-from-bottom-4 duration-700" : ""
              }`}
              style={{
                animationDelay: isInView ? `${index * 150}ms` : "0ms",
              }}
            >
              <div className="text-5xl font-black text-[#0052cc] mb-3">{stat.value}</div>
              <h3 className="text-xl font-bold text-[#001d4d] mb-2">{stat.label}</h3>
              <p className="text-gray-600 leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
