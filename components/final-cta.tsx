"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("animate-fade-up")
      })
    }, { threshold: 0.1 })

    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/warm-glow-background.jpg" alt="Warm ambient background" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/60 to-foreground/40" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <span className="reveal opacity-0 inline-flex items-center justify-center gap-3 text-xs tracking-[0.25em] uppercase text-background/60 mb-8"><span className="w-8 h-px bg-gold/60" />Начните сегодня<span className="w-8 h-px bg-gold/60" /></span>
        <h2 className="reveal opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-7xl font-light text-background leading-tight">Готовы к новому образу?</h2>
        <p className="reveal opacity-0 animation-delay-200 mt-8 text-xl text-background/70 max-w-xl mx-auto leading-relaxed">Запишитесь на консультацию - это первый шаг к образу, который будет работать на вас каждый день.</p>
        <div className="reveal opacity-0 animation-delay-300 mt-12">
          <Link href="tel:+74951234567" className="inline-flex items-center px-10 py-5 text-sm tracking-widest uppercase bg-background text-foreground hover:bg-gold hover:text-foreground transition-all duration-500">Записаться</Link>
        </div>
        <div className="reveal opacity-0 animation-delay-400 mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-background/60 text-sm">
          <span>+7 (495) 123-45-67</span>
          <span className="hidden md:block w-px h-4 bg-background/30" />
          <span>info@forme.ru</span>
          <span className="hidden md:block w-px h-4 bg-background/30" />
          <span>Москва, ул. Тверская, 12</span>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
    </section>
  )
}
