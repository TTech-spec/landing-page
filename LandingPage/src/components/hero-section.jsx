import { Button } from "@/components/ui/button"
import { ChevronRight, ChevronLeft } from "lucide-react"
import { useState, useEffect } from "react"
import heroBg from "@/images/Just compute it_ 2025.jpg"
import img2 from "@/images/Commissioned headshots for Wigwe University, 2024….jpg"
import img3 from "@/images/Corporate Photoshoot ✨.jpg"
import img4 from "@/images/Marvin Sulistio.jpg"

const carouselImages = [heroBg, img2, img3, img4]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background carousel */}
      <div className="absolute inset-0 z-0">
        {carouselImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Hero slide ${index + 1}`}
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-50" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/40 via-green-800/30 to-background" />
      </div>

      {/* Carousel controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-primary/30 hover:bg-primary/50 transition-colors"
      >
        <ChevronLeft className="h-6 w-6 text-foreground" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-primary/30 hover:bg-primary/50 transition-colors"
      >
        <ChevronRight className="h-6 w-6 text-foreground" />
      </button>

      {/* Carousel indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide ? "bg-primary w-8" : "bg-primary/30 w-2"
            }`}
          />
        ))}
      </div>

      {/* Green accent shapes */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary opacity-20 blur-3xl rounded-full" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary opacity-20 blur-3xl rounded-full" />

      <div className="relative z-10 container mx-auto px-9 text-center">
        <div className="max-w-5xl mx-auto space-y-8">
          <h1 className="font-mono text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-balance mb-8">
            <span className="typewriter typewriter-1 text-foreground">BUILD THE</span>
            <br />
            <span className="typewriter typewriter-2 text-primary">FUTURE</span>
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-light max-w-3xl mx-auto text-pretty">
            {
              "Transforming businesses with cutting-edge AI solutions and cloud infrastructure that scale with your vision"
            }
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button
              size="lg"
              className="text-lg px-6 py-4 font-bold bg-primary text-primary-foreground hover:bg-primary/90 group flex items-center"
            >
              START FREE TRIAL
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-6 py-4 font-bold border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              VIEW DEMO
            </Button>
          </div>

          <div className="pt-12 flex items-center justify-center gap-12 text-sm font-mono">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">99.9%</div>
              <div className="text-muted-foreground">UPTIME</div>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">500K+</div>
              <div className="text-muted-foreground">USERS</div>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">150+</div>
              <div className="text-muted-foreground">COUNTRIES</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
