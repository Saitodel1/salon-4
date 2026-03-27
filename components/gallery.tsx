"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const looks = [
  { title: "Soft Volume", category: "Укладка", image: "/images/look-soft-volume.jpg" },
  { title: "Clean Shape", category: "Стрижка", image: "/images/look-clean-shape.jpg" },
  { title: "Evening Gloss", category: "Укладка", image: "/images/look-evening-gloss.jpg" },
  { title: "Modern Blonde", category: "Окрашивание", image: "/images/look-modern-blonde.jpg" },
  { title: "Quiet Drama", category: "Окрашивание", image: "/images/look-quiet-drama.jpg" },
]

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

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

  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [selectedImage])

  return (
    <>
      <section id="gallery" ref={sectionRef} className="py-32 lg:py-40 bg-gradient-to-b from-background via-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="reveal opacity-0 inline-flex items-center justify-center gap-3 text-xs tracking-[0.25em] uppercase text-muted-foreground mb-6"><span className="w-8 h-px bg-gold" />Портфолио<span className="w-8 h-px bg-gold" /></span>
            <h2 className="reveal opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground">Избранные образы</h2>
            <p className="reveal opacity-0 animation-delay-200 mt-6 text-lg text-muted-foreground max-w-xl mx-auto">Коллекция работ, отражающая наш взгляд на современную и точную красоту.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {looks.map((look, index) => (
              <button key={look.title} onClick={() => setSelectedImage(look.image)} className={`reveal opacity-0 group relative overflow-hidden cursor-pointer text-left ${index === 0 || index === 3 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`} style={{ animationDelay: `${(index + 3) * 100}ms` }}>
                <Image src={look.image} alt={look.title} fill className="object-cover transition-all duration-700 group-hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-xs tracking-[0.15em] uppercase text-background/70 mb-1 block">{look.category}</span>
                  <h3 className="font-serif text-xl lg:text-2xl text-background">{look.title}</h3>
                </div>
              </button>
            ))}
          </div>
          <div className="reveal opacity-0 flex justify-center mt-16">
            <a href="#contact" className="inline-flex items-center gap-4 text-sm tracking-widest uppercase text-foreground hover:text-gold transition-colors duration-300">Смотреть все работы<span className="w-8 h-px bg-current" /></a>
          </div>
        </div>
      </section>
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center p-4 lg:p-12 animate-fade-in" onClick={() => setSelectedImage(null)}>
          <button onClick={() => setSelectedImage(null)} className="absolute top-6 right-6 p-2 text-background/80 hover:text-background transition-colors" aria-label="Close"><X className="w-6 h-6" /></button>
          <div className="relative max-w-4xl max-h-full aspect-[3/4] w-full">
            <Image src={selectedImage} alt="Selected look" fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </>
  )
}
