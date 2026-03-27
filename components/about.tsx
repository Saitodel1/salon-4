"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

const values = [
  { number: "12+", label: "лет опыта" },
  { number: "5000+", label: "клиентов" },
  { number: "50+", label: "проектов и съемок" },
]

export function About() {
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
    <section id="about" ref={sectionRef} className="py-32 lg:py-40 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="reveal opacity-0 relative">
            <div className="aspect-[4/5] relative overflow-hidden">
              <Image src="/images/salon-interior.jpg" alt="FORME salon interior" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-gold/20 -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t border-l border-gold/30" />
          </div>
          <div>
            <span className="reveal opacity-0 inline-flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-muted-foreground mb-6"><span className="w-8 h-px bg-gold" />О салоне</span>
            <h2 className="reveal opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl font-light leading-tight text-foreground mb-8">Пространство, где создается образ</h2>
            <div className="reveal opacity-0 animation-delay-200 space-y-6 text-muted-foreground leading-relaxed">
              <p>FORME - это не просто салон красоты. Это пространство, где форма, цвет, текстура и настроение собираются в цельный образ с вниманием к каждой детали.</p>
              <p>Мы работаем для тех, кто ценит сдержанную элегантность, качество исполнения и персональный подход. Каждый визит - это не шаблонная услуга, а продуманная работа над стилем.</p>
              <p>Наша команда - это стилисты с опытом работы в beauty- и fashion-проектах, тонким чувством актуальных тенденций и умением адаптировать их под индивидуальность каждого клиента.</p>
            </div>
            <div className="reveal opacity-0 animation-delay-300 grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-border">
              {values.map((stat) => (
                <div key={stat.label}>
                  <span className="font-serif text-3xl lg:text-4xl text-foreground">{stat.number}</span>
                  <span className="block text-sm text-muted-foreground mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
