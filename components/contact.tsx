"use client"

import { useRef, useEffect, useState } from "react"

export default function Contact() {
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
    <section id="contactos" className="py-24 bg-gradient-to-b from-white to-[#f8fbff] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0052cc]/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/2" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Contact Info */}
          <div className={`${isInView ? "animate-in fade-in slide-in-from-left-8 duration-700" : ""}`}>
            <h2 className="text-4xl lg:text-5xl font-black text-[#001d4d] mb-6">Tem alguma dúvida ou sugestão?</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Entre em contacto connosco através das nossas redes sociais ou envie-nos um email!
            </p>

            <div className="space-y-4">
              <a
                href="https://www.facebook.com/iniciativadigital22"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:text-[#0052cc] transition-colors group"
              >
                <div className="w-10 h-10 bg-[#00d4ff]/10 rounded-full flex items-center justify-center group-hover:bg-[#00d4ff]/20 transition-all">
                  <span className="text-lg">f</span>
                </div>
                <span className="font-medium">Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/iniciativa.digital/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:text-[#0052cc] transition-colors group"
              >
                <div className="w-10 h-10 bg-[#00d4ff]/10 rounded-full flex items-center justify-center group-hover:bg-[#00d4ff]/20 transition-all">
                  <span className="text-lg">@</span>
                </div>
                <span className="font-medium">Instagram</span>
              </a>
              <a
                href="https://wa.me/351912557296"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:text-[#0052cc] transition-colors group"
              >
                <div className="w-10 h-10 bg-[#00d4ff]/10 rounded-full flex items-center justify-center group-hover:bg-[#00d4ff]/20 transition-all">
                  <span className="text-lg">💬</span>
                </div>
                <span className="font-medium">+351 912 557 296</span>
              </a>
              <a
                href="mailto:geral@iniciativadigital.pt"
                className="flex items-center gap-3 text-gray-700 hover:text-[#0052cc] transition-colors group"
              >
                <div className="w-10 h-10 bg-[#00d4ff]/10 rounded-full flex items-center justify-center group-hover:bg-[#00d4ff]/20 transition-all">
                  <span className="text-lg">✉️</span>
                </div>
                <span className="font-medium">geral@iniciativadigital.pt</span>
              </a>
            </div>
          </div>

          {/* Right Side - CTA */}
          <div className={`${isInView ? "animate-in fade-in slide-in-from-right-8 duration-700 delay-200" : ""}`}>
            <div className="bg-gradient-to-br from-[#001d4d] to-[#003d7a] rounded-2xl p-8 border border-[#00d4ff]/30 backdrop-blur">
              <h3 className="text-3xl font-bold text-white mb-4">Agende uma consultoria gratuita!</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Preencha o nosso formulário e solicite uma consultoria 100% gratuita. Vamos analisar a situação da sua
                empresa e apresentar soluções personalizadas.
              </p>

              <div className="space-y-4 mb-8">
                <button className="w-full px-6 py-3 bg-[#00d4ff] text-[#001d4d] rounded-lg font-bold hover:bg-white transition-all duration-300 hover:shadow-xl hover:shadow-[#00d4ff]/20">
                  Formulário - Pequenas e Médias Empresas
                </button>
                <button className="w-full px-6 py-3 bg-transparent border-2 border-[#00d4ff] text-[#00d4ff] rounded-lg font-bold hover:bg-[#00d4ff] hover:text-[#001d4d] transition-all duration-300">
                  Formulário - Particulares / Produtos Digitais
                </button>
              </div>

              <p className="text-xs text-gray-400 text-center">Responderemos no máximo em 24 horas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
