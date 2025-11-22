"use client"

import { useEffect, useState } from "react"
import Navigation from "@/components/navigation"
import FooterComponent from "@/components/footer-component"

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <main className="overflow-hidden">
      <Navigation />

      {/* Hero Section with Image */}
      <section className="min-h-screen bg-gradient-to-br from-[#001d4d] via-[#003399] to-[#001d4d] pt-20 flex items-center relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d4ff] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div
              className={`transform transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}
            >
              <span className="text-[#00d4ff] text-sm font-semibold tracking-wider">INICIATIVA DIGITAL</span>
              <h1 className="text-5xl lg:text-6xl font-bold text-white mt-4 leading-tight">
                Soluções inovadoras para um mundo digital
              </h1>
              <p className="text-gray-300 text-lg mt-6 leading-relaxed">
                Ajudamos empresas e empreendedores a crescer no mundo digital com estratégias de marketing focadas em
                resultados reais.
              </p>

              <div className="flex gap-4 mt-8">
                <a
                  href="/contactos"
                  className="px-8 py-3 bg-[#00d4ff] text-[#001d4d] rounded-full font-semibold hover:bg-white transition-all duration-300 hover:shadow-xl"
                >
                  Solicitar Consultoria
                </a>
                <a
                  href="/servicos"
                  className="px-8 py-3 border-2 border-[#00d4ff] text-white rounded-full font-semibold hover:bg-[#00d4ff] hover:text-[#001d4d] transition-all duration-300"
                >
                  Ver Serviços
                </a>
              </div>
            </div>

            {/* Image */}
            <div
              className={`transform transition-all duration-1000 delay-300 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff] to-blue-500 rounded-3xl blur-3xl opacity-20"></div>
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nO3FtZQuX4zyXhxPButvW5qgABvMkM.png"
                  alt="Mulher profissional com laptop"
                  className="relative rounded-3xl w-full h-auto shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quem Somos Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#00d4ff] text-sm font-semibold tracking-wider">QUEM SOMOS</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#001d4d] mt-4">
              Uma Agência de Marketing Digital Focada em Resultados
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Somos uma agência de marketing digital focada em <strong>estratégia, criatividade e tecnologia</strong>{" "}
                ao serviço do seu crescimento. Com mais de 5 anos de experiência, ajudamos PME's, marcas pessoais e
                infoprodutores de diversas áreas a transformar o seu negócio.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Trabalhamos consigo para criar uma <strong>presença online forte</strong>, gerar{" "}
                <strong>leads qualificadas (clientes potenciais qualificados)</strong> e transformar visibilidade em
                faturação. Desde a gestão de anúncios pagos à automação de marketing, cuidamos de cada detalhe para que
                o seu negócio se destaque.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Acreditamos que cada negócio tem potencial único. O nosso trabalho é revelar esse potencial através de
                estratégias <strong>personalizadas, baseadas em dados e focadas em resultados mensuráveis</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-[#00d4ff]/10 to-blue-500/10 border border-[#00d4ff]/30 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-5xl font-bold text-[#00d4ff] mb-2">+5</div>
                <p className="text-gray-700 font-semibold">Anos de Experiência</p>
                <p className="text-sm text-gray-600 mt-2">
                  Em projetos de marketing digital, automação e tráfego pago.
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#00d4ff]/10 to-blue-500/10 border border-[#00d4ff]/30 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-5xl font-bold text-[#00d4ff] mb-2">2.5K+</div>
                <p className="text-gray-700 font-semibold">Clientes Satisfeitos</p>
                <p className="text-sm text-gray-600 mt-2">
                  Desde PME's, marcas pessoais e infoprodutores de diversas áreas.
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#00d4ff]/10 to-blue-500/10 border border-[#00d4ff]/30 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-5xl font-bold text-[#00d4ff] mb-2">
                  <svg
                    className="w-16 h-16 mx-auto text-[#00d4ff]"
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Outer sphere */}
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="currentColor"
                      opacity="0.1"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    {/* Latitude lines */}
                    <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
                    <ellipse
                      cx="50"
                      cy="50"
                      rx="35"
                      ry="20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                    {/* Longitude lines */}
                    <path
                      d="M 50 15 Q 65 50 50 85 Q 35 50 50 15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      opacity="0.4"
                    />
                    <path d="M 20 50 L 80 50" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
                    {/* Center dot */}
                    <circle cx="50" cy="50" r="3" fill="currentColor" />
                  </svg>
                </div>
                <p className="text-gray-700 font-semibold">Presença Global</p>
                <p className="text-sm text-gray-600 mt-2">Projetos realizados a nível nacional e internacional.</p>
              </div>

              <div className="bg-gradient-to-br from-[#00d4ff]/10 to-blue-500/10 border border-[#00d4ff]/30 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-5xl font-bold text-[#00d4ff] mb-2">24/7</div>
                <p className="text-gray-700 font-semibold">Suporte Dedicado</p>
                <p className="text-sm text-gray-600 mt-2">Disponíveis para apoiar o crescimento do seu negócio.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#001d4d] to-[#0033cc] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Pronto para crescer digitalmente?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Conheça os nossos serviços e como podemos ajudar o seu negócio a ter sucesso online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/servicos"
              className="px-8 py-3 bg-[#00d4ff] text-[#001d4d] rounded-full font-semibold hover:bg-white transition-all duration-300 hover:shadow-xl"
            >
              Ver Serviços
            </a>
            <a
              href="/contactos"
              className="px-8 py-3 border-2 border-[#00d4ff] text-white rounded-full font-semibold hover:bg-[#00d4ff] hover:text-[#001d4d] transition-all duration-300"
            >
              Contactar Agora
            </a>
          </div>
        </div>
      </section>

      <FooterComponent />
    </main>
  )
}
