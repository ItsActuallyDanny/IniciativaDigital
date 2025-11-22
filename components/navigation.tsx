"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-gradient-to-b from-[#001d4d] to-[#003399] shadow-md"
          : "bg-gradient-to-b from-[#001d4d] to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-32 h-auto relative">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logotipo%20Branco%20-%20Horizontal%20PNG%40216x-5DwxmNoLHgtDMn7OkJJLFYQ7wmtE4T.png"
                alt="Iniciativa Digital"
                width={120}
                height={50}
                className="object-contain"
              />
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8 text-white">
            <Link href="/" className="hover:text-[#00d4ff] transition-colors font-medium">
              Início
            </Link>
            <Link href="/servicos" className="hover:text-[#00d4ff] transition-colors font-medium">
              Serviços
            </Link>
            <Link href="/consultoria" className="hover:text-[#00d4ff] transition-colors font-medium">
              Solicitar Consultoria
            </Link>
          </nav>

          {/* CTA Button */}
          <Link
            href="/contactos"
            className="px-6 py-2 bg-[#00d4ff] text-[#001d4d] rounded-full font-semibold hover:bg-white transition-all duration-300 hover:shadow-lg"
          >
            Contactos
          </Link>
        </div>
      </div>
    </header>
  )
}
