import { HeroSection } from "../components/hero-section"
import { FeaturesSection } from "../components/features-section"
import { TestimonialsSection } from "../components/testimonials-section"
import { PricingSection } from "../components/pricing-section"
import { Footer } from "../components/footer"
import { useScrollAnimation } from "../hooks/useScrollAnimation"

function AnimatedSection({ children }) {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
    >
      {children}
    </div>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <AnimatedSection>
        <FeaturesSection />
      </AnimatedSection>
      <AnimatedSection>
        <TestimonialsSection />
      </AnimatedSection>
      <AnimatedSection>
        <PricingSection />
      </AnimatedSection>
      <Footer />
    </main>
  )
}
