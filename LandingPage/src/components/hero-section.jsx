import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import heroBg from "@/images/Just compute it_ 2025.jpg"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Hero background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      {/* Green accent shapes */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary opacity-20 blur-3xl rounded-full" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary opacity-20 blur-3xl rounded-full" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-5xl mx-auto space-y-8">
          <h1 className="font-mono text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-balance">
            <span className="text-foreground">BUILD THE</span>
            <br />
            <span className="text-primary">FUTURE</span>
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-light max-w-3xl mx-auto text-pretty">
            {
              "Transforming businesses with cutting-edge AI solutions and cloud infrastructure that scale with your vision"
            }
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button
              size="lg"
              className="text-lg px-8 py-6 font-bold bg-primary text-primary-foreground hover:bg-primary/90 group"
            >
              START FREE TRIAL
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 font-bold border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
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
