import Link from "next/link";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function OurStoryStrip() {
  return (
    <section className="py-24 bg-skillet-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeReveal>
            <SectionHeading
              label="Our Philosophy"
              title="Seasonal European, grounded in Malaysia"
              subtitle="Skillet KL occupies two floors of Menara Hap Seng 3 — a wine cellar, a Social Room lounge, and a main dining hall dressed in sculptural dried flower installations that change with every season, just as our menu does."
            />
            <div className="mt-8 space-y-4">
              <p className="font-sans text-sm text-skillet-ink/60 leading-relaxed">
                Part of <span className="text-skillet-ink font-medium">The KARLS Group</span> — sibling to the Michelin-starred Beta KL — Skillet is helmed by <span className="text-skillet-ink font-medium">Executive Chef Raymond Tham</span>, whose cooking draws on European classical technique and the ingredients that grow, swim, and ferment around us in Malaysia.
              </p>
              <p className="font-sans text-sm text-skillet-ink/60 leading-relaxed">
                The result is a menu that is precise without being cold, seasonal without being precious, and deeply flavourful in a way that only comes from knowing both traditions intimately.
              </p>
            </div>
            <Link
              href="/our-story"
              className="inline-flex items-center mt-8 font-sans text-xs tracking-[0.14em] uppercase text-skillet-burgundy border-b border-skillet-burgundy/40 pb-0.5 hover:border-skillet-burgundy transition-colors duration-200"
            >
              Our Story →
            </Link>
          </FadeReveal>

          <FadeReveal delay={0.15}>
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
                  alt="Chef Raymond Tham at Skillet KL"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-skillet-sage/20 -z-10" />
              <div className="absolute -top-4 -right-4 border border-skillet-gold/20 w-24 h-24 -z-10" />
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}
