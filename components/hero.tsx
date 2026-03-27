"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown } from "lucide-react"

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("animate-fade-up")
      })
    }, { threshold: 0.1 })

    const elements = heroRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/hero-editorial.jpg" alt="Editorial beauty portrait" fill className="object-cover object-center" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-background/30" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
        <div className="max-w-2xl">
          <div className="reveal opacity-0 mb-8">
            <span className="inline-flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-muted-foreground"><span className="w-8 h-px bg-gold" />Editorial Beauty Space</span>
          </div>
          <h1 className="reveal opacity-0 animation-delay-100">
            <span className="block font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight text-foreground">Точность формы.</span>
            <span className="block font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight text-foreground mt-2">Сила впечатления.</span>
          </h1>
          <p className="reveal opacity-0 animation-delay-200 mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">Пространство, где форма, цвет и текстура становятся инструментами создания безупречного образа.</p>
          <div className="reveal opacity-0 animation-delay-300 flex flex-col sm:flex-row gap-4 mt-12">
            <Link href="#contact" className="inline-flex items-center justify-center px-8 py-4 text-sm tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300">Записаться</Link>
            <Link href="#gallery" className="inline-flex items-center justify-center px-8 py-4 text-sm tracking-widest uppercase border border-foreground/20 text-foreground hover:bg-foreground/5 transition-all duration-300">Смотреть образы</Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-muted-foreground">
        <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>
      <div className="absolute top-1/4 right-12 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" />
      <div className="absolute bottom-1/4 right-12 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" />
    </section>
  )
}
