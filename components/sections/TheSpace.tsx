import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const spaces = [
  {
    label: "The Wine Cellar",
    description:
      "A curated cellar of European and New World wines, selected to complement Chef Raymond's seasonal menu.",
    image: "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?w=800&q=80",
  },
  {
    label: "The Social Room",
    description:
      "A cosy cocktail lounge for pre-dinner aperitifs or a lingering nightcap — intimate, unhurried, and very well-stocked.",
    image: "https://images.unsplash.com/photo-1534353473418-4cfa0c56d60d?w=800&q=80",
  },
  {
    label: "The Dining Hall",
    description:
      "Two floors of considered comfort — linen-dressed tables beneath sculptural dried flower installations that mark the changing seasons.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
  },
];

export function TheSpace() {
  return (
    <section className="py-24 bg-skillet-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeReveal>
          <SectionHeading
            label="The Space"
            title="Two floors above the city"
            subtitle="Menara Hap Seng 3, at the intersection of Jalan P. Ramlee and Jalan Sultan Ismail — a setting as considered as the food."
            center
            className="mb-14"
          />
        </FadeReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {spaces.map((space, i) => (
            <FadeReveal key={space.label} delay={i * 0.1}>
              <div className="group relative overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-skillet-ink/70 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="font-sans text-[0.6rem] tracking-[0.18em] uppercase text-skillet-gold mb-2">
                    {space.label}
                  </p>
                  <p className="font-sans text-xs text-skillet-cream/70 leading-relaxed">
                    {space.description}
                  </p>
                </div>
              </div>
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
