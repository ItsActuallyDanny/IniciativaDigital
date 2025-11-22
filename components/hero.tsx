"use client"

interface HeroProps {
  scrollY: number
}

export default function Hero({ scrollY }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-screen bg-gradient-to-br from-[#001d4d] via-[#002d66] to-[#003d7a] overflow-hidden pt-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 right-10 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        <div
          className="absolute bottom-20 left-10 w-80 h-80 bg-[#00d4ff]/3 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * -0.1}px)` }}
        />
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
          {/* Left Content */}
          <div className="animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="text-[#00d4ff] text-sm font-semibold tracking-wider mb-4">INICIATIVA DIGITAL</div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Soluções inovadoras para um mundo digital.
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Ajudamos empresas e empreendedores a crescer no mundo digital com estratégias de marketing e automação
              focadas em resultados reais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-[#00d4ff] text-[#001d4d] rounded-full font-bold hover:bg-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                Solicitar Consultoria Gratuita
              </button>
              <button className="px-8 py-4 border-2 border-[#00d4ff] text-[#00d4ff] rounded-full font-bold hover:bg-[#00d4ff]/10 transition-all duration-300">
                Ver Serviços
              </button>
            </div>
          </div>

          {/* Right Content - Hero Image Placeholder */}
          <div className="animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/20 to-[#003d7a] rounded-2xl blur-2xl" />
              <div className="relative bg-gradient-to-br from-[#00d4ff]/10 to-[#003d7a] rounded-2xl p-8 border border-[#00d4ff]/30 backdrop-blur">
                <div className="aspect-square bg-[#00d4ff]/5 rounded-lg flex items-center justify-center">
                  <img
                    src="/mulher-orange-consultoria-digital-marketing-modern.jpg"
                    alt="Consultoria Digital"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
