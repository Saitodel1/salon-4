"use client"

import Link from "next/link"
import { Instagram } from "lucide-react"

const navLinks = [
  { label: "Главная", href: "#" },
  { label: "Услуги", href: "#services" },
  { label: "Образы", href: "#gallery" },
  { label: "О салоне", href: "#about" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl font-light tracking-wider text-background">FORME</span>
              <span className="block text-[10px] tracking-[0.3em] text-background/50 uppercase mt-1">Beauty House</span>
            </Link>
            <p className="text-background/60 text-sm leading-relaxed max-w-xs">Пространство образа, формы и трансформации в самом сердце Москвы.</p>
          </div>
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-background/50 mb-6">Навигация</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.label}><Link href={link.href} className="text-background/70 hover:text-background transition-colors duration-300">{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-background/50 mb-6">Контакты</h4>
            <ul className="space-y-4 text-background/70">
              <li><a href="tel:+74951234567" className="hover:text-background transition-colors duration-300">+7 (495) 123-45-67</a></li>
              <li><a href="mailto:info@forme.ru" className="hover:text-background transition-colors duration-300">info@forme.ru</a></li>
              <li><a href="https://instagram.com/forme.beauty" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-background transition-colors duration-300"><Instagram className="w-4 h-4" />@forme.beauty</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-background/50 mb-6">Адрес и часы работы</h4>
            <address className="not-italic text-background/70 space-y-4">
              <p>Москва, ул. Тверская, 12<br />м. Тверская / Пушкинская</p>
              <p>Пн - Пт: 10:00 - 21:00<br />Сб - Вс: 10:00 - 20:00</p>
            </address>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/40 text-sm">© 2026 FORME Beauty House. Все права защищены.</p>
          <div className="flex items-center gap-6 text-sm text-background/40"><Link href="#" className="hover:text-background/70 transition-colors duration-300">Политика конфиденциальности</Link></div>
        </div>
      </div>
    </footer>
  )
}
