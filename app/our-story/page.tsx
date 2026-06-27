import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-skillet-cream">
      <div className="relative h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1600&q=85"
          alt="Skillet KL kitchen"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-skillet-ink/60 to-skillet-ink/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="font-sans text-[0.65rem] tracking-[0.22em] uppercase text-skillet-gold mb-3">
              The KARLS Group
            </p>
            <h1 className="font-heading font-light text-skillet-cream text-5xl md:text-6xl">
              Our Story
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <FadeReveal>
            <SectionHeading
              label="The Beginning"
              title="A kitchen with a clear point of view"
            />
            <div className="mt-6 space-y-4">
              <p className="font-sans text-sm text-skillet-ink/65 leading-relaxed">
                Skillet began on Jalan Perak — a smaller room, a tighter menu, and the same conviction that European classical cooking, when grounded in local ingredients and honest technique, could produce something genuinely worth travelling for.
              </p>
              <p className="font-sans text-sm text-skillet-ink/65 leading-relaxed">
                The move to Menara Hap Seng 3 gave the kitchen room to breathe. Two floors, a proper wine cellar, a lounge worth lingering in, and a dining hall where the season announces itself in the dried flower installations above your head.
              </p>
            </div>
          </FadeReveal>

          <FadeReveal delay={0.12}>
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80"
                alt="Skillet KL interior"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <FadeReveal delay={0.08}>
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
                alt="Skillet KL food"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeReveal>

          <FadeReveal delay={0.15}>
            <SectionHeading
              label="Chef Raymond Tham"
              title="Technique as a tool, not a destination"
            />
            <div className="mt-6 space-y-4">
              <p className="font-sans text-sm text-skillet-ink/65 leading-relaxed">
                Chef Raymond Tham trained within the European classical tradition and brings to Skillet a sensibility shaped equally by that rigour and by the abundance of ingredients available in Malaysia — produce, seafood, spices, ferments — that simply don&apos;t exist in the European pantry.
              </p>
              <p className="font-sans text-sm text-skillet-ink/65 leading-relaxed">
                The result is cooking that is confident in its technique — consommés clarified to the point of transparency, duck aged until the flavour concentrates, chocolate brought to seven simultaneous expressions — but never indifferent to where it is being cooked.
              </p>
              <p className="font-sans text-sm text-skillet-ink/65 leading-relaxed">
                &ldquo;Something old, something new, something borrowed&rdquo; is not a wedding superstition here. It is a kitchen philosophy.
              </p>
            </div>
          </FadeReveal>
        </div>

        <FadeReveal>
          <div className="bg-skillet-ink p-10 text-center">
            <p className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-skillet-gold mb-4">
              The KARLS Group
            </p>
            <p className="font-heading font-light text-skillet-cream text-xl md:text-2xl leading-relaxed mb-4">
              Skillet KL is a sibling to Beta KL — one of Malaysia&apos;s Michelin-starred restaurants — and part of a group that believes great restaurants are built from conviction, not formula.
            </p>
            <div className="w-12 h-px bg-skillet-gold/40 mx-auto mt-6" />
          </div>
        </FadeReveal>
      </div>
    </div>
  );
}
