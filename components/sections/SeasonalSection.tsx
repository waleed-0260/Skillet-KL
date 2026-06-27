import { FadeReveal } from "@/components/shared/FadeReveal";

const seasons = [
  {
    name: "Spring",
    description: "Asparagus, peas, morels, and the first light greens of the year.",
    image: "https://images.unsplash.com/photo-1490750967868-88df5691cc09?w=600&q=80",
    color: "text-[#6B8E4E]",
  },
  {
    name: "Summer",
    description: "Stone fruit, tomatoes at peak, and the abundance of the warm months.",
    image: "https://images.unsplash.com/photo-1468245856972-a0333f3f8293?w=600&q=80",
    color: "text-[#B89B5E]",
  },
  {
    name: "Autumn",
    description: "Truffle, game, root vegetables, and the deep, earthy palette of fall.",
    image: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&q=80",
    color: "text-[#A0522D]",
  },
  {
    name: "Winter",
    description: "Citrus, preserved, slow-cooked — the quiet intensity of the cold season.",
    image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=600&q=80",
    color: "text-[#6B7B8D]",
  },
];

export function SeasonalSection() {
  return (
    <section className="py-24 bg-skillet-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <FadeReveal>
          <div className="text-center mb-16">
            <p className="font-sans text-[0.65rem] tracking-[0.22em] uppercase text-skillet-gold mb-4">
              The Room Changes. So Does the Menu.
            </p>
            <h2 className="font-heading font-light text-skillet-cream leading-tight text-3xl md:text-4xl lg:text-5xl">
              Dressed in Dried Flowers
            </h2>
            <div className="w-12 h-px bg-skillet-gold mx-auto mt-5" />
            <p className="font-sans text-sm text-skillet-cream/50 max-w-lg mx-auto mt-6 leading-relaxed">
              The dried flower installations in our dining hall are not decoration — they are a calendar. Each arrangement marks the season we are cooking through. When the flowers change, the menu changes too.
            </p>
          </div>
        </FadeReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
          {seasons.map((season, i) => (
            <FadeReveal key={season.name} delay={i * 0.08}>
              <div className="group relative overflow-hidden bg-skillet-ink aspect-[3/4]">
                <img
                  src={season.image}
                  alt={`${season.name} at Skillet KL`}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 scale-105 group-hover:scale-100 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-skillet-ink/80 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <p className={`font-heading font-light text-2xl mb-2 ${season.color}`}>
                    {season.name}
                  </p>
                  <p className="font-sans text-[0.65rem] text-skillet-cream/50 leading-relaxed">
                    {season.description}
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
