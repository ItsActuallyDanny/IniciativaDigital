"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import Navigation from "@/components/navigation"
import FooterComponent from "@/components/footer-component"

export default function Consultoria() {
  const searchParams = useSearchParams()
  const tabParam = searchParams.get("tab")

  const [activeTab, setActiveTab] = useState<"pmes" | "conhecimento">(
    tabParam === "conhecimento" ? "conhecimento" : "pmes",
  )

  return (
    <main className="overflow-hidden">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#001d4d] via-[#0033cc] to-[#001d4d] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="transform transition-all duration-1000 translate-y-0 opacity-100">
            <span className="text-[#00d4ff] text-sm font-semibold tracking-wider">SOLICITAR CONSULTORIA</span>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mt-4">Agende a Sua Consultoria Gratuita</h1>
            <p className="text-gray-300 text-lg mt-6 max-w-2xl">
              Escolha o formulário apropriado para a sua situação e solicite a sua consultoria personalizada.
            </p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white py-12 sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => setActiveTab("pmes")}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "pmes" ? "bg-[#00d4ff] text-[#001d4d]" : "bg-gray-100 text-[#001d4d] hover:bg-gray-200"
              }`}
            >
              Pequenas e Médias Empresas
            </button>
            <button
              onClick={() => setActiveTab("conhecimento")}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "conhecimento"
                  ? "bg-[#00d4ff] text-[#001d4d]"
                  : "bg-gray-100 text-[#001d4d] hover:bg-gray-200"
              }`}
            >
              Tem Algum Conhecimento ou Paixão?
            </button>
          </div>
        </div>
      </section>

      {/* Forms Section */}
      <section className="py-20 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            {activeTab === "pmes" && (
              <div className="animate-fade-in">
                <h2 className="text-3xl font-bold text-[#001d4d] mb-6">Formulário - Pequenas e Médias Empresas</h2>
                <p className="text-gray-600 mb-8">
                  Preencha o formulário abaixo e entraremos em contacto em breve para discutir como podemos ajudar o seu
                  negócio a crescer.
                </p>
                <iframe
                  src="https://app.iniciativadigital.pt/widget/form/O74gT07PQ5CGl8geCHev"
                  width="100%"
                  height="1400"
                  frameBorder="0"
                  className="rounded-xl"
                  style={{ border: "none" }}
                />
              </div>
            )}

            {activeTab === "conhecimento" && (
              <div className="animate-fade-in">
                <h2 className="text-3xl font-bold text-[#001d4d] mb-6">
                  Formulário - Tem Algum Conhecimento ou Paixão?
                </h2>
                <p className="text-gray-600 mb-8">
                  Se tem conhecimento, experiência ou paixão por um tema específico e quer transformar isso num negócio
                  digital, preencha este formulário. Ajudamos a estruturar e escalar o seu projeto.
                </p>
                <iframe
                  src="https://app.iniciativadigital.pt/widget/form/0NMHdNs2m9gZqtQfewBy"
                  width="100%"
                  height="1400"
                  frameBorder="0"
                  className="rounded-xl"
                  style={{ border: "none" }}
                />
              </div>
            )}
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-bold text-[#001d4d] mb-4">O Que Esperar?</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-[#00d4ff] font-bold">1.</span>
                  <span>Analisamos o seu formulário com atenção</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#00d4ff] font-bold">2.</span>
                  <span>Agendamos uma chamada consigo</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#00d4ff] font-bold">3.</span>
                  <span>Propomos uma estratégia personalizada para o seu caso</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#00d4ff] font-bold">4.</span>
                  <span>Discutimos os próximos passos</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-bold text-[#001d4d] mb-4">Porquê Trabalhar Connosco?</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-[#00d4ff]">✓</span>
                  <span>Mais de 5 anos de experiência</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#00d4ff]">✓</span>
                  <span>Consultoria 100% gratuita</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#00d4ff]">✓</span>
                  <span>Estratégias focadas em resultados</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#00d4ff]">✓</span>
                  <span>Suporte dedicado personalizado</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FooterComponent />
    </main>
  )
}
