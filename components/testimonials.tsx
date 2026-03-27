"use client"

import { useEffect, useRef } from "react"

const testimonials = [
  { quote: "Это единственное место, где я полностью доверяю свой образ мастерам. Результат всегда тонкий, точный и очень мой.", author: "Анна М.", role: "Клиент с 2019 года" },
  { quote: "Не салон, а настоящая студия образа. Здесь понимают стиль, не навязывают лишнего и очень точно слышат запрос.", author: "Елена К.", role: "Fashion-редактор" },
  { quote: "После FORME больше не хочется искать другое место. Уровень мастерства и внимания к деталям здесь действительно безупречный.", author: "Мария В.", role: "Клиент с 2020 года" },
]

export function Testimonials() {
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
    <section ref={sectionRef} className="py-32 lg:py-40 bg-gradient-to-b from-background via-accent/20 to-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="reveal opacity-0 inline-flex items-center justify-center gap-3 text-xs tracking-[0.25em] uppercase text-muted-foreground mb-6"><span className="w-8 h-px bg-gold" />Отзывы<span className="w-8 h-px bg-gold" /></span>
          <h2 className="reveal opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground">Что говорят наши клиенты</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.author} className="reveal opacity-0" style={{ animationDelay: `${(index + 2) * 150}ms` }}>
              <div className="relative h-full p-8 lg:p-10 bg-background border border-border/50 hover:border-gold/30 transition-colors duration-500">
                <div className="absolute -top-4 left-8 text-6xl font-serif text-gold/30 leading-none">{"\u201C"}</div>
                <blockquote className="relative z-10 pt-4"><p className="font-serif text-xl lg:text-2xl font-light leading-relaxed text-foreground italic">{testimonial.quote}</p></blockquote>
                <div className="mt-8 pt-8 border-t border-border">
                  <span className="block text-foreground font-medium">{testimonial.author}</span>
                  <span className="text-sm text-muted-foreground">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
