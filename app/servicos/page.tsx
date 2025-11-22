"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import FooterComponent from "@/components/footer-component"
import { ChevronDown, ChevronUp } from "lucide-react"

const servicesData = {
  pmes: [
    {
      id: 1,
      title: "Gestão de Redes Sociais",
      description:
        "Transforme as suas redes sociais numa verdadeira 'montra'. Criamos publicações que geram visibilidade, confiança e novos contactos todos os dias.",
      image: "/social-media-management-professional-dashboard-int.jpg",
      detailedInfo:
        "As redes sociais são hoje a primeira impressão do seu negócio. Gerimos conteúdo estratégico e postagens consistentes direcionadas que atraem, criam envolvimento e convertem seguidores em clientes reais. Não publicamos por publicar — cada post tem objetivo, cada imagem tem propósito.",
    },
    {
      id: 2,
      title: "Gestão de Tráfego",
      description:
        "Chegar às pessoas certas, no momento certo. Fazemos campanhas na Meta e no Google ou outras redes sociais que trazem clientes reais até ao seu negócio — sem desperdiçar um euro.",
      image: "/digital-traffic-analytics-3d-visualization-network.jpg",
      detailedInfo:
        "O tráfego pago bem executado traz resultados imediatos. Criamos campanhas segmentadas na Meta e Google que chegam às pessoas certas, no momento certo, com a mensagem certa. Cada euro investido é rastreado, medido e otimizado para máximo retorno.",
    },
    {
      id: 3,
      title: "Construção de Páginas de Captura",
      description:
        "Uma boa página pode ser a diferença entre perder um cliente ou ganhar uma venda. Criamos páginas rápidas, atrativas e pensadas para converter visitantes em pedidos de orçamento, contactos e novas vendas.",
      image: "/landing-page-conversion-3d-modern-web-design.jpg",
      detailedInfo:
        "Uma página de captura não é apenas bonita — deve converter. Criamos páginas de captura otimizadas para cada campanha, com textos persuasivos, design claro e chamadas à ação irresistíveis. O resultado? Clientes potenciais (leads qualificadas) que se tornam clientes reais.",
    },
    {
      id: 4,
      title: "Email Marketing",
      description:
        "Quantas vezes um cliente comprou uma vez e nunca mais voltou? Através de campanhas automáticas e mensagens personalizadas, ajudamos a manter viva a relação com os seus clientes.",
      image: "/email-marketing-automation-3d-illustration-envelop.jpg",
      detailedInfo:
        "O email é um dos canais mais rentáveis para manter clientes envolvidos. Criamos sequências automáticas, newsletters segmentadas e campanhas personalizadas que mantêm os seus clientes próximos e prontos para comprar de novo.",
    },
    {
      id: 5,
      title: "Design Digital e Edição de Vídeo",
      description:
        "Deixe os seus conteúdos com aspeto profissional. Criamos artes, vídeos e anúncios de grande impacto",
      image: "/digital-design-video-editing-creative-studio-3d.jpg",
      detailedInfo:
        "Na era digital, a primeira impressão é visual. Criamos designs modernos, banners impactantes, publicações profissionais e vídeos de qualidade que elevam a credibilidade da sua marca e aumentam o envolvimento dos seus clientes.",
    },
    {
      id: 6,
      title: "Automações e Agentes de IA",
      description:
        "Poupe tempo e ganhe eficiência. Criamos sistemas automáticos que respondem, agendam e seguem os seus contactos 24 horas por dia.",
      image: "/ai-automation-robot-technology-3d-digital-workflow.jpg",
      detailedInfo:
        "A automação inteligente poupa horas de trabalho. Criamos fluxos automáticos no WhatsApp, email e website que respondem a clientes, agendam consultas e seguem clientes potenciais (leads) — tudo funciona enquanto dorme.",
    },
  ],
  conhecimento: [
    {
      id: 9,
      title: "Gestão de Redes Sociais",
      description:
        "Cria autoridade e vende todos os dias sem desperdiçar em seguidores. Não tratamos de estratégia de publicar por publicar: focamos em conteúdo que converte os seus alunos e clientes potenciais (leads qualificadas) em vendas.",
      image: "/social-media-management-professional-dashboard-int.jpg",
      detailedInfo:
        "Para criadores de conteúdo e infoprodutores, as redes sociais são o principal canal de vendas. Gerimos conteúdo estratégico que educa, diverte e vende — construindo comunidades envolvidas que geram receita consistente.",
    },
    {
      id: 10,
      title: "Gestão de Tráfego",
      description:
        "Apostar em anúncios sem estratégia é como conduzir com os olhos vendados. Na Iniciativa Digital, gerimos o seu tráfego com base em dados reais, estudados para o público e segmentados — quem realmente tem interesse no seu conhecimento, produto ou serviço.",
      image: "/digital-traffic-analytics-3d-visualization-network.jpg",
      detailedInfo:
        "Criadores com conhecimento valioso precisam de tráfego qualificado. Criamos campanhas de tráfego pago segmentadas que trazem pessoas genuinamente interessadas no seu conteúdo, produto ou curso.",
    },
    {
      id: 11,
      title: "Construção de Páginas de Captura",
      description:
        "Uma boa página pode ser a diferença entre um visitante curioso e um novo aluno. Criamos páginas profissionais que comunicam a sua proposta de valor de forma clara e emocional, gerando confiança e ação.",
      image: "/landing-page-conversion-3d-modern-web-design.jpg",
      detailedInfo:
        "As suas páginas de captura precisam converter visitantes em alunos, membros ou clientes. Criamos páginas persuasivas, otimizadas para SEO e com chamadas à ação poderosas que maximizam vendas.",
    },
    {
      id: 12,
      title: "Email Marketing",
      description:
        "Os e-mails certos vendem mesmo enquanto dorme. Desenvolvemos campanhas automáticas e mensagens personalizadas que mantêm viva a relação com os seus clientes. O resultado? Maior fidelização e mais faturação.",
      image: "/email-marketing-automation-3d-illustration-envelop.jpg",
      detailedInfo:
        "O email é ouro puro para criadores. Construímos funis de email que educam, estabelecem autoridade e vendem automaticamente — gerando receita passiva enquanto você cria conteúdo novo.",
    },
    {
      id: 13,
      title: "Design Digital e Edição de Vídeo",
      description:
        "No digital, a primeira impressão é tudo. Tratamos da imagem e dos vídeos dos seus cursos e anúncios para que pareçam — e sejam — profissionais. O seu conteúdo ganha consistência visual e reforça a sua autoridade no mercado.",
      image: "/digital-design-video-editing-creative-studio-3d.jpg",
      detailedInfo:
        "Criadores profissionais precisam de visual profissional. Editamos vídeos, criamos imagens impactantes, designs para redes sociais e materiais promocionais que elevam a percepção de valor da sua marca.",
    },
    {
      id: 14,
      title: "Automações e Agentes de IA",
      description:
        "Imagine responder a todos os interessados em segundos, 24h por dia, com uma mensagem personalizada. Criamos automações inteligentes e agentes de IA que integram o seu WhatsApp, email e site — poupando tempo e garantindo que nenhuma oportunidade se perde.",
      image: "/ai-automation-robot-technology-3d-digital-workflow.jpg",
      detailedInfo:
        "Criadores precisam de sistemas inteligentes que trabalhem enquanto dormem. Criamos bots e automações de IA que respondem a perguntas, qualificam clientes potenciais (leads) e vendem automaticamente — libertando-o para criar conteúdo.",
    },
    {
      id: 15,
      title: "Cursos Online",
      description:
        "Tem conhecimento, mas falta estrutura ou estratégia? Ajudamos a transformar o seu conhecimento num produto digital completo — com módulos, funil de vendas e lançamento profissional. Do primeiro vídeo ao pagamento do aluno, tratamos de tudo.",
      image: "/online-courses-learning-platform-3d-education.jpg",
      detailedInfo:
        "Criar e vender um curso online requer conhecimento, tecnologia e marketing. Estamos presentes em todo o processo: desde a estruturação do conteúdo, setup da plataforma, funil de vendas até à estratégia do lançamento de forma a gerar resultados.",
    },
    {
      id: 16,
      title: "Construção de E-Books",
      description:
        "O e-book é uma das formas mais eficazes de captar clientes potenciais (leads) e mostrar autoridade. Criamos e-books visuais e envolventes que transmitem confiança e aumentam a percepção de valor do seu projeto.",
      image: "/ebook-publishing-digital-book-3d-illustration.jpg",
      detailedInfo:
        "Um e-book bem executado atrai clientes potenciais qualificadas (leads qualificadas) e estabelece expertise. Criamos e-books visualmente atraentes, com conteúdo estratégico e sequências de email que convertem leitores em clientes.",
    },
  ],
}

export default function ServicosPage() {
  const [activeTab, setActiveTab] = useState<"pmes" | "conhecimento">("pmes")
  const [expandedService, setExpandedService] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const currentServices = activeTab === "pmes" ? servicesData.pmes : servicesData.conhecimento

  const toggleService = (id: number) => {
    setExpandedService(expandedService === id ? null : id)
  }

  const getButtonColor = (index: number) => {
    const colors = [
      "bg-[#001d4d] text-white hover:bg-[#003399]",
      "bg-[#00d4ff] text-[#001d4d] hover:bg-white",
      "border-2 border-[#001d4d] text-[#001d4d] hover:bg-[#001d4d] hover:text-white",
      "bg-gradient-to-r from-[#001d4d] to-[#00d4ff] text-white hover:shadow-lg",
    ]
    return colors[index % colors.length]
  }

  return (
    <main className="overflow-hidden">
      <Navigation />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#001d4d] via-[#0033cc] to-[#001d4d] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <span className="text-[#00d4ff] text-sm font-semibold tracking-wider">OS NOSSOS SERVIÇOS</span>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mt-4">O Que Fazemos Pelos Nossos Clientes?</h1>
            <p className="text-gray-300 text-lg mt-6 max-w-2xl">
              Explore os nossos serviços especializados para Pequenas e Médias Empresas ou para quem tem Conhecimento ou
              Paixão por um tema.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-12 shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => {
                setActiveTab("pmes")
                setExpandedService(null)
              }}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "pmes"
                  ? "bg-[#001d4d] text-white shadow-lg"
                  : "bg-white text-[#001d4d] border-2 border-[#001d4d] hover:bg-[#001d4d] hover:text-white"
              }`}
            >
              Pequenas e Médias Empresas
            </button>
            <button
              onClick={() => {
                setActiveTab("conhecimento")
                setExpandedService(null)
              }}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "conhecimento"
                  ? "bg-[#00d4ff] text-[#001d4d] shadow-lg"
                  : "bg-white text-[#001d4d] border-2 border-[#00d4ff] hover:bg-[#00d4ff] hover:text-[#001d4d]"
              }`}
            >
              Tem Algum Conhecimento ou Paixão?
            </button>
          </div>
        </div>
      </section>

      {activeTab === "pmes" && (
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-[#00d4ff] text-sm font-semibold tracking-wider">PEQUENAS E MÉDIAS EMPRESAS</span>
                <h2 className="text-4xl lg:text-5xl font-bold text-[#001d4d] mt-4 mb-6">
                  O seu potencial merece uma estratégia certa
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Na Iniciativa Digital, acreditamos que cada Pequena e Média Empresa tem um potencial enorme, por vezes
                  falta apenas a estratégia certa para o revelar.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Trabalhamos consigo para criar uma presença online forte, gerar leads qualificadas (clientes
                  potenciais qualificadas) e transformar visibilidade em faturação. Desde a gestão de anúncios pagos à
                  automação de marketing, cuidamos de cada detalhe para que o seu negócio se destaque e cresça de forma
                  previsível e sustentável.
                </p>
                <a
                  href="/consultoria?tab=pmes"
                  className="inline-block px-8 py-3 bg-[#00d4ff] text-[#001d4d] rounded-full font-semibold hover:bg-white transition-all duration-300 hover:shadow-xl mt-4"
                >
                  Solicitar Consultoria Gratuita
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <img
                  src="/small-business-team-managing-warehouse-inventory-o.jpg"
                  alt="Equipa PME a gerir operações de negócio"
                  className="rounded-2xl w-full h-auto shadow-lg"
                />
                <img
                  src="/small-business-owners-working-together-in-shop-or-.jpg"
                  alt="Proprietários de PME a trabalhar em equipa"
                  className="rounded-2xl w-full h-auto shadow-lg mt-6 sm:mt-0"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === "conhecimento" && (
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <img
                  src="/passionate-person-cooking-food-in-kitchen-enjoying.jpg"
                  alt="Pessoa apaixonada pela culinária"
                  className="rounded-2xl w-full h-auto shadow-lg"
                />
                <img
                  src="/musician-playing-guitar-or-artist-creating-music-p.jpg"
                  alt="Artista ou músico apaixonado pelo seu trabalho"
                  className="rounded-2xl w-full h-auto shadow-lg mt-6 sm:mt-0"
                />
              </div>
              <div>
                <span className="text-[#00d4ff] text-sm font-semibold tracking-wider">
                  TEM ALGUM CONHECIMENTO OU PAIXÃO?
                </span>
                <h2 className="text-4xl lg:text-5xl font-bold text-[#001d4d] mt-4 mb-6">
                  Transforme a sua Paixão num Negócio Lucrativo
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Na Iniciativa Digital, mostramos-lhe como tornar essa paixão num projeto lucrativo e com propósito.
                  Pode ser um curso, uma consultoria, um infoproduto ou qualquer outro formato que reflita o seu
                  conhecimento.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Trabalhamos consigo em cada fase: desde a estruturação da sua proposta, criação de conteúdo
                  profissional, construção da sua presença online até às estratégias de venda e automação que garantem
                  que o seu conhecimento gera receita consistente.
                </p>
                <a
                  href="/consultoria?tab=conhecimento"
                  className="inline-block px-8 py-3 bg-[#00d4ff] text-[#001d4d] rounded-full font-semibold hover:bg-white transition-all duration-300 hover:shadow-xl mt-4"
                >
                  Solicitar Consultoria Gratuita
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${activeTab === "pmes" ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-6`}
          >
            {currentServices.map((service) => (
              <div
                key={service.id}
                className={`group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden flex flex-col ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
              >
                {/* Service Image */}
                <div className="w-full h-48 rounded-t-2xl overflow-hidden bg-gradient-to-br from-[#001d4d]/10 to-[#00d4ff]/10 flex items-center justify-center flex-shrink-0">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg text-[#001d4d] mb-3 group-hover:text-[#00d4ff] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>

                  <button
                    onClick={() => toggleService(service.id)}
                    className="font-semibold text-sm flex items-center gap-1 transition-all group-hover:translate-x-1 mt-auto px-4 py-2 rounded-full border-2 border-[#001d4d] text-[#001d4d] hover:bg-[#001d4d] hover:text-white"
                  >
                    Saber Mais {expandedService === service.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>

                  {expandedService === service.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200 bg-gradient-to-b from-[#001d4d]/5 to-transparent -mx-6 -mb-6 px-6 py-4 rounded-b-2xl">
                      <p className="text-gray-700 text-sm leading-relaxed">{service.detailedInfo}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#001d4d] to-[#0033cc] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Interessado em algum serviço?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            {activeTab === "pmes"
              ? "Solicite uma consultoria gratuita e descubra como podemos transformar o seu negócio."
              : "Solicite uma consultoria gratuita e descubra como podemos ajudar a transformar a sua paixão num projeto lucrativo."}
          </p>
          <a
            href={activeTab === "pmes" ? "/consultoria?tab=pmes" : "/consultoria?tab=conhecimento"}
            className="px-8 py-3 bg-[#00d4ff] text-[#001d4d] rounded-full font-semibold hover:bg-white transition-all duration-300 hover:shadow-xl inline-block"
          >
            Solicitar Consultoria Gratuita
          </a>
        </div>
      </section>

      <FooterComponent />
    </main>
  )
}
