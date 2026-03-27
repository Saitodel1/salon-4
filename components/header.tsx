"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Главная", href: "#" },
  { label: "Услуги", href: "#services" },
  { label: "Образы", href: "#gallery" },
  { label: "О салоне", href: "#about" },
  { label: "Контакты", href: "#contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-500", isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border/50" : "bg-transparent")}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <nav className="flex items-center justify-between h-20">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-2xl font-medium tracking-wider text-foreground">FORME</span>
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">Beauty House</span>
          </Link>
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="text-sm tracking-wide text-foreground/80 hover:text-foreground transition-colors duration-300">{item.label}</Link>
            ))}
          </div>
          <div className="hidden lg:block">
            <Link href="#contact" className="inline-flex items-center px-6 py-2.5 text-sm tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300">Записаться</Link>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2" aria-label="Toggle menu">
            {isMobileMenuOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
          </button>
        </nav>
        <div className={cn("lg:hidden overflow-hidden transition-all duration-500", isMobileMenuOpen ? "max-h-96 pb-6" : "max-h-0")}>
          <div className="flex flex-col gap-4 pt-4 border-t border-border/50">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="text-lg tracking-wide text-foreground/80 hover:text-foreground transition-colors">{item.label}</Link>
            ))}
            <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="inline-flex items-center justify-center px-6 py-3 mt-4 text-sm tracking-wide bg-primary text-primary-foreground">Записаться</Link>
          </div>
        </div>
      </div>
    </header>
  )
}
