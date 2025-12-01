import { Star } from "lucide-react"
import testimonial1 from "@/images/Commissioned headshots for Wigwe University, 2024….jpg"
import testimonial2 from "@/images/Corporate Photoshoot ✨.jpg"
import testimonial3 from "@/images/Marvin Sulistio.jpg"

const testimonials = [
  {
    name: "Marcus Rivera",
    role: "CTO, TechVision Inc",
    image: testimonial1,
    content:
      "The platform's AI capabilities are game-changing. We've reduced deployment time by 80% and our team can focus on innovation instead of infrastructure.",
    rating: 5,
  },
  {
    name: "Sarah Chen",
    role: "Founder, StartupHub",
    image: testimonial2,
    content:
      "Switching to this platform was the best decision we made. The scalability and security features let us grow from 1,000 to 100,000 users seamlessly.",
    rating: 5,
  },
  {
    name: "David Thompson",
    role: "VP Engineering, DataCorp",
    image: testimonial3,
    content:
      "We've tested dozens of solutions and this is the only one that delivers on its promises. The performance and reliability are unmatched in the industry.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-mono text-4xl md:text-6xl font-bold mb-4 text-balance">
            TRUSTED BY
            <span className="text-primary"> INNOVATORS</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            {"Join thousands of companies building the future on our platform"}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="p-8 bg-card border border-border hover:border-primary transition-colors group">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                />
                <div>
                  <h3 className="font-bold text-lg">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed">{testimonial.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
