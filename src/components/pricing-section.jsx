import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const pricingTiers = [
  {
    name: "STARTER",
    price: "49",
    period: "/month",
    description: "Perfect for small teams getting started",
    features: [
      "Up to 10 team members",
      "100 GB storage",
      "Basic AI features",
      "24/7 email support",
      "99.9% uptime SLA",
      "Community access",
    ],
  },
  {
    name: "PROFESSIONAL",
    price: "199",
    period: "/month",
    description: "For growing businesses that need more",
    features: [
      "Up to 50 team members",
      "1 TB storage",
      "Advanced AI automation",
      "Priority support",
      "Custom integrations",
      "Advanced analytics",
      "SSO authentication",
    ],
    featured: true,
  },
  {
    name: "ENTERPRISE",
    price: "Custom",
    period: "",
    description: "Tailored solutions for large organizations",
    features: [
      "Unlimited team members",
      "Unlimited storage",
      "Custom AI models",
      "Dedicated account manager",
      "White-label options",
      "On-premise deployment",
      "Custom SLA agreements",
    ],
  },
]

export function PricingSection() {
  return (
    <section className="py-24 md:py-32 bg-card relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary opacity-5 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-mono text-4xl md:text-6xl font-bold mb-4 text-balance">
            PLANS THAT
            <span className="text-primary"> SCALE</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Flexible pricing for teams of all sizes. Start free, upgrade as you grow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`p-8 bg-background border-2 pricing-card animate-scale-up transition-all duration-300 ${
                tier.featured
                  ? "border-primary scale-105 md:scale-110 shadow-2xl shadow-primary/20"
                  : "border-border hover:border-primary"
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {tier.featured && (
                <div className="bg-primary text-primary-foreground text-sm font-bold px-3 py-1 w-fit mb-4 font-mono">
                  MOST POPULAR
                </div>
              )}

              <h3 className="font-mono text-3xl font-bold mb-2">{tier.name}</h3>
              <p className="text-muted-foreground mb-6">{tier.description}</p>

              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  {tier.price === "Custom" ? (
                    <span className="text-5xl font-bold font-mono">{tier.price}</span>
                  ) : (
                    <>
                      <span className="text-5xl font-bold font-mono">${tier.price}</span>
                      <span className="text-muted-foreground">{tier.period}</span>
                    </>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {tier.price === "Custom" ? "Contact sales" : "Billed annually"}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" strokeWidth={3} />
                    <span className="text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full font-bold py-6 transition-all duration-300 hover:scale-105 ${
                  tier.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                }`}
                size="lg"
              >
                {tier.price === "Custom" ? "CONTACT SALES" : "START FREE TRIAL"}
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12 max-w-3xl mx-auto text-pretty">
          * All plans include a 14-day free trial. No credit card required. Cancel anytime. Custom enterprise solutions
          available with dedicated support and SLA agreements.
        </p>
      </div>
    </section>
  )
}
