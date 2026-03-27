"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

const stages = [
  { title: "До преображения", description: "Точка отсчета, где форма только начинает проявляться.", image: "/images/transform-before.jpg" },
  { title: "Момент работы", description: "Тонкая настройка цвета, текстуры и движения волос.", image: "/images/transform-during.jpg" },
  { title: "Готовый образ", description: "Финальный результат, в котором уверенность читается с первого взгляда.", image: "/images/transform-after.jpg" },
]

export function Transformation() {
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
    <section ref={sectionRef} className="py-32 lg:py-40 bg-gradient-to-b from-background via-card to-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-20 lg:mb-28">
          <span className="reveal opacity-0 inline-flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-muted-foreground mb-6"><span className="w-8 h-px bg-gold" />История трансформации</span>
          <h2 className="reveal opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground">Путь к образу - это процесс, а не случайность</h2>
        </div>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6">
          {stages.map((stage, index) => (
            <div key={stage.title} className={`reveal opacity-0 ${index === 0 ? "lg:col-span-5 lg:row-span-2" : index === 1 ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-6 lg:col-start-6"}`} style={{ animationDelay: `${(index + 2) * 100}ms` }}>
              <div className={`group relative overflow-hidden ${index === 0 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <Image src={stage.image} alt={stage.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
                <div className={`absolute inset-0 transition-opacity duration-500 ${index === 0 ? "bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" : index === 1 ? "bg-gradient-to-t from-foreground/50 via-transparent to-transparent" : "bg-gradient-to-t from-gold/30 via-transparent to-transparent"}`} />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <span className={`text-xs tracking-[0.2em] uppercase mb-2 block ${index === 2 ? "text-foreground/90" : "text-background/80"}`}>{String(index + 1).padStart(2, "0")}</span>
                  <h3 className={`font-serif text-2xl lg:text-3xl font-light mb-2 ${index === 2 ? "text-foreground" : "text-background"}`}>{stage.title}</h3>
                  <p className={`text-sm ${index === 2 ? "text-foreground/70" : "text-background/70"}`}>{stage.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden lg:flex items-center justify-center mt-20">
          <div className="flex items-center gap-4"><div className="w-16 h-px bg-border" /><div className="w-2 h-2 rounded-full bg-gold" /><div className="w-16 h-px bg-border" /></div>
        </div>
      </div>
    </section>
  )
}
