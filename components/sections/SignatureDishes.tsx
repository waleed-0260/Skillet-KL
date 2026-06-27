import Link from "next/link";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DishCard } from "@/components/menu/DishCard";
import { signatureDishes } from "@/lib/data/menu";

export function SignatureDishes() {
  return (
    <section className="py-24 bg-skillet-cream">
      <div className="max-w-7xl mx-auto px-6">
        <FadeReveal>
          <SectionHeading
            label="Signature"
            title="Dishes worth returning for"
            center
            className="mb-14"
          />
        </FadeReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {signatureDishes.map((dish, i) => (
            <FadeReveal key={dish.id} delay={i * 0.08}>
              <DishCard dish={dish} />
            </FadeReveal>
          ))}
        </div>

        <FadeReveal>
          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center px-10 py-3.5 border border-skillet-ink/30 text-skillet-ink font-sans text-xs tracking-[0.14em] uppercase hover:bg-skillet-ink hover:text-skillet-cream transition-colors duration-300"
            >
              View Full Menu
            </Link>
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
