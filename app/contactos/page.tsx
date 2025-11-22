"use client"
import Navigation from "@/components/navigation"
import FooterComponent from "@/components/footer-component"

export default function Contactos() {
  return (
    <main className="overflow-hidden">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#001d4d] via-[#0033cc] to-[#001d4d] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#00d4ff] text-sm font-semibold tracking-wider">CONTACTE-NOS</span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mt-4">Tem Alguma Dúvida ou Sugestão?</h1>
          <p className="text-gray-300 text-lg mt-6 max-w-2xl">
            Entre em contacto connosco através das nossas Redes Sociais ou envie-nos um Email!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#001d4d] mb-8">Informações de Contacto</h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00d4ff]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#001d4d] mb-1">Telemóvel</h3>
                    <a href="tel:+351912557296" className="text-gray-600 hover:text-[#00d4ff] transition-colors">
                      +351 912 557 296
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00d4ff]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#001d4d] mb-1">Email</h3>
                    <a
                      href="mailto:geral@iniciativadigital.pt"
                      className="text-gray-600 hover:text-[#00d4ff] transition-colors"
                    >
                      geral@iniciativadigital.pt
                    </a>
                  </div>
                </div>

                {/* Redes Sociais */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00d4ff]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#001d4d] mb-2">Redes Sociais</h3>
                    <div className="flex gap-4">
                      <a
                        href="https://facebook.com/iniciativadigital22"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-[#00d4ff] transition-colors font-medium"
                      >
                        Facebook
                      </a>
                      <a
                        href="https://instagram.com/iniciativa.digital/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-[#00d4ff] transition-colors font-medium"
                      >
                        Instagram
                      </a>
                      <a
                        href="https://wa.me/351912557296"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-[#00d4ff] transition-colors font-medium"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="font-semibold text-[#001d4d] mb-4">Solicite uma Consultoria Gratuita!</h3>
                <p className="text-gray-600 text-sm mb-6">
                  Preencha o nosso formulário e solicite uma consultoria 100% gratuita. Faremos uma análise
                  personalizada do seu negócio.
                </p>
                <a
                  href="/consultoria?tab=pmes"
                  className="inline-block px-6 py-3 bg-[#001d4d] text-white rounded-full font-semibold hover:bg-[#003399] transition-all duration-300"
                >
                  Preencher Formulário
                </a>
              </div>
            </div>

            {/* Visual Image Section */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/customer-support-illustration.png"
                alt="Suporte ao cliente - Mulher com headset"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <FooterComponent />
    </main>
  )
}
