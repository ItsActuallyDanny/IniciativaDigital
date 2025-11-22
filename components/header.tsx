"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Header() {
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
        isScrolled ? "bg-white/95 backdrop-blur shadow-md" : "bg-gradient-to-b from-[#001d4d] to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="#" className="flex items-center gap-2 group">
            <div className="w-12 h-12 rounded-full border-2 border-[#00d4ff] flex items-center justify-center bg-[#001d4d] group-hover:bg-opacity-80 transition-all">
              <span className="text-[#00d4ff] font-bold text-lg">iD</span>
            </div>
            <div className={`hidden sm:flex flex-col ${isScrolled ? "text-[#001d4d]" : "text-white"}`}>
              <span className="font-bold text-sm">INICIATIVA</span>
              <span className="text-[#00d4ff] text-xs">DIGITAL</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className={`hidden md:flex gap-8 ${isScrolled ? "text-[#001d4d]" : "text-white"}`}>
            <Link href="#inicio" className="hover:text-[#00d4ff] transition-colors font-medium">
              Início
            </Link>
            <Link href="#servicos" className="hover:text-[#00d4ff] transition-colors font-medium">
              Serviços
            </Link>
            <Link href="#sobre" className="hover:text-[#00d4ff] transition-colors font-medium">
              Sobre
            </Link>
            <Link href="#contactos" className="hover:text-[#00d4ff] transition-colors font-medium">
              Contactos
            </Link>
          </nav>

          {/* CTA Button */}
          <Link
            href="#contactos"
            className="px-6 py-2 bg-[#00d4ff] text-[#001d4d] rounded-full font-semibold hover:bg-white transition-all duration-300 hover:shadow-lg"
          >
            Contactos
          </Link>
        </div>
      </div>
    </header>
  )
}
