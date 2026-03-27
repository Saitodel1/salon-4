"use client"

import { useEffect, useRef } from "react"
import { Scissors, Palette, Sparkles, Droplets, RefreshCw } from "lucide-react"

const services = [
  { title: "Стрижка", description: "Архитектура формы, точность линий и индивидуальный подход к каждому силуэту.", icon: Scissors, accent: "hover:border-gold/40" },
  { title: "Окрашивание", description: "Работа с цветом как искусство: от деликатных оттенков до смелых акцентов.", icon: Palette, accent: "hover:border-gold/40" },
  { title: "Укладка", description: "Финальный штрих образа: объем, текстура и движение, собранные в точный результат.", icon: Sparkles, accent: "hover:border-gold/40" },
  { title: "Уход", description: "Глубокое восстановление структуры волос на премиальных составах и профессиональных протоколах.", icon: Droplets, accent: "hover:border-gold/40" },
  { title: "Восстановление", description: "Интенсивные программы для поврежденных волос с заметным возвращением плотности и блеска.", icon: RefreshCw, accent: "hover:border-gold/40" },
]

export function Services() {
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
    <section id="services" ref={sectionRef} className="py-32 lg:py-40 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="reveal opacity-0 inline-flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-muted-foreground mb-6"><span className="w-8 h-px bg-gold" />Что мы делаем</span>
            <h2 className="reveal opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground">Направления</h2>
          </div>
          <p className="reveal opacity-0 animation-delay-200 text-muted-foreground max-w-md text-lg leading-relaxed">Каждое направление строится на глубокой экспертизе, внимании к деталям и уважении к индивидуальности клиента.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div key={service.title} className={`reveal opacity-0 group bg-background p-8 lg:p-12 border border-transparent transition-all duration-500 ${service.accent}`} style={{ animationDelay: `${(index + 3) * 100}ms` }}>
                <div className="mb-8"><div className="w-12 h-12 flex items-center justify-center border border-border group-hover:border-gold/40 transition-colors duration-500"><Icon className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors duration-500" /></div></div>
                <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4 block">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-2xl lg:text-3xl font-light text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            )
          })}
          <div className="reveal opacity-0 group bg-primary p-8 lg:p-12 flex flex-col justify-between min-h-[280px]" style={{ animationDelay: "800ms" }}>
            <div>
              <span className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 mb-4 block">Консультация</span>
              <h3 className="font-serif text-2xl lg:text-3xl font-light text-primary-foreground mb-4">Не знаете, с чего начать?</h3>
              <p className="text-primary-foreground/70 leading-relaxed">Запишитесь на консультацию, и мы подберем формат ухода, стрижки или окрашивания под ваш запрос.</p>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-primary-foreground mt-8 group-hover:gap-4 transition-all duration-300">Записаться<span className="w-6 h-px bg-primary-foreground" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
