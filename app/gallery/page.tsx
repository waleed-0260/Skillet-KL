"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85", alt: "Skillet KL main dining hall", category: "Interior" },
  { src: "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?w=1200&q=85", alt: "Skillet KL wine cellar", category: "Interior" },
  { src: "https://images.unsplash.com/photo-1534353473418-4cfa0c56d60d?w=1200&q=85", alt: "The Social Room lounge", category: "Interior" },
  { src: "https://images.unsplash.com/photo-1490750967868-88df5691cc09?w=1200&q=85", alt: "Dried flower installation", category: "Interior" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=85", alt: "Australian Wagyu Striploin", category: "Dishes" },
  { src: "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=1200&q=85", alt: "Dry Aged Duck Breast", category: "Dishes" },
  { src: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=1200&q=85", alt: "Confit Salmon", category: "Dishes" },
  { src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&q=85", alt: "Texture of Chocolate", category: "Dishes" },
  { src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&q=85", alt: "Longan Bread", category: "Dishes" },
  { src: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&q=85", alt: "Spring Harvest dessert", category: "Dishes" },
  { src: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=1200&q=85", alt: "Silkie Chicken Consommé", category: "Dishes" },
  { src: "https://images.unsplash.com/photo-1572441713132-51c75654db73?w=1200&q=85", alt: "Ratatouille en Fleur", category: "Dishes" },
];

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<(typeof galleryImages)[0] | null>(null);

  return (
    <div className="min-h-screen bg-skillet-ink pt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <FadeReveal>
          <SectionHeading
            label="Gallery"
            title="The room, the dish, the season"
            center
            light
            className="mb-14"
          />
        </FadeReveal>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {galleryImages.map((image, i) => (
            <FadeReveal key={i} delay={i * 0.04}>
              <button
                onClick={() => setLightbox(image)}
                className="block w-full overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-skillet-gold"
                aria-label={`View ${image.alt}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading={i > 3 ? "lazy" : "eager"}
                  />
                  <div className="absolute inset-0 bg-skillet-ink/0 group-hover:bg-skillet-ink/20 transition-colors duration-300" />
                </div>
              </button>
            </FadeReveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-skillet-ink/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-skillet-cream/60 hover:text-skillet-cream transition-colors"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X className="size-6" />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[85vh] overflow-hidden"
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-w-full max-h-[80vh] object-contain"
              />
              <p className="font-sans text-xs text-skillet-cream/40 text-center mt-3 tracking-widest uppercase">
                {lightbox.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
