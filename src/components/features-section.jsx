import { Zap, Gauge, Shield, Cpu } from "lucide-react"

const features = [
  {
    icon: Cpu,
    title: "AI-POWERED AUTOMATION",
    description:
      "Leverage advanced machine learning to automate workflows and boost productivity by 10x with intelligent decision-making.",
  },
  {
    icon: Zap,
    title: "LIGHTNING-FAST PERFORMANCE",
    description:
      "Global CDN with edge computing delivers sub-100ms response times worldwide for seamless user experiences.",
  },
  {
    icon: Shield,
    title: "ENTERPRISE SECURITY",
    description:
      "Bank-grade encryption, SOC 2 compliance, and zero-trust architecture protecting your critical data 24/7.",
  },
  {
    icon: Gauge,
    title: "INFINITE SCALABILITY",
    description:
      "Auto-scaling infrastructure that grows with your business from startup to enterprise without configuration.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 md:py-32 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary opacity-10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary opacity-10 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-mono text-4xl md:text-6xl font-bold mb-4 text-balance">
            TECHNOLOGY THAT
            <span className="text-primary"> SCALES</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Enterprise-grade infrastructure designed to power your innovation from day one
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-background border border-border hover:border-primary transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 transition-opacity" />
              <feature.icon className="h-12 w-12 text-primary mb-6" strokeWidth={1.5} />
              <h3 className="font-mono text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
