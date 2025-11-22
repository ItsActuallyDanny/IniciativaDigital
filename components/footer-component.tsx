"use client"

import Link from "next/link"
import Image from "next/image"

export default function FooterComponent() {
  return (
    <footer className="bg-[#001d4d] text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="w-40 h-40 relative mb-0">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logotipo%20Branco%20-%20Horizontal%20PNG%40216x-5DwxmNoLHgtDMn7OkJJLFYQ7wmtE4T.png"
                alt="Iniciativa Digital"
                width={160}
                height={160}
                className="object-contain"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Links Rápidos</h3>
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <Link href="/" className="hover:text-[#00d4ff] transition-colors">
                Início
              </Link>
              <Link href="/servicos" className="hover:text-[#00d4ff] transition-colors">
                Serviços
              </Link>
              <Link href="/contactos" className="hover:text-[#00d4ff] transition-colors">
                Contactos
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <p>📞 +351 912 557 296</p>
              <p>✉️ geral@iniciativadigital.pt</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4">Redes Sociais</h3>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/iniciativadigital22"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00d4ff] transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com/iniciativa.digital/"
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

        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>© 2025 Iniciativa Digital. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
