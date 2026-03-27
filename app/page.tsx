import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Transformation } from "@/components/transformation"
import { Services } from "@/components/services"
import { Gallery } from "@/components/gallery"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Transformation />
      <Services />
      <Gallery />
      <About />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  )
}
