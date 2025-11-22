"use client"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#001d4d] text-white py-12 relative overflow-hidden">
      {/* Background Elements */}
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-[#00d4ff]/20">
          {/* Logo */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full border-2 border-[#00d4ff] flex items-center justify-center">
                <span className="text-[#00d4ff] font-bold">iD</span>
              </div>
              <div>
                <p className="font-bold text-sm">INICIATIVA</p>
                <p className="text-[#00d4ff] text-xs">DIGITAL</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">Soluções inovadoras para um mundo digital.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4 text-[#00d4ff]">Navegação</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#inicio" className="hover:text-[#00d4ff] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#00d4ff] transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-[#00d4ff] transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#contactos" className="hover:text-[#00d4ff] transition-colors">
                  Contactos
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-[#00d4ff]">Serviços</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-[#00d4ff] transition-colors">
                  Gestão de Redes Sociais
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00d4ff] transition-colors">
                  Gestão de Tráfego
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00d4ff] transition-colors">
                  Email Marketing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00d4ff] transition-colors">
                  Automações
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-[#00d4ff]">Contacte-nos</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-[#00d4ff] transition-colors">+351 912 557 296</li>
              <li className="hover:text-[#00d4ff] transition-colors">geral@iniciativadigital.pt</li>
              <li className="hover:text-[#00d4ff] transition-colors">Portugal</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {currentYear} Iniciativa Digital. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/iniciativadigital22"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00d4ff] transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/iniciativa.digital/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00d4ff] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://wa.me/351912557296"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00d4ff] transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
