"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-end pb-20 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85"
          alt="Skillet KL dining room"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-skillet-ink/85 via-skillet-ink/30 to-skillet-ink/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-sans text-[0.65rem] tracking-[0.22em] uppercase text-skillet-gold mb-4">
            Michelin Selected 2024 · 2025 · 2026
          </p>

          <h1 className="font-heading font-light text-skillet-cream leading-none mb-4"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
          >
            skillet
          </h1>

          <p className="font-sans text-sm md:text-base text-skillet-cream/70 tracking-[0.08em] mb-10 max-w-sm">
            Modern European · Refined &amp; Redefined
            <br />
            <span className="text-skillet-cream/40 text-xs">
              Menara Hap Seng 3, Kuala Lumpur
            </span>
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center px-8 py-3.5 bg-skillet-burgundy text-skillet-cream font-sans text-xs tracking-[0.14em] uppercase hover:bg-skillet-burgundy/85 transition-colors duration-300"
            >
              View Menu
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center px-8 py-3.5 border border-skillet-cream/50 text-skillet-cream font-sans text-xs tracking-[0.14em] uppercase hover:border-skillet-gold hover:text-skillet-gold transition-colors duration-300"
            >
              Reserve a Table
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 right-8 hidden md:block">
        <div className="w-px h-16 bg-skillet-gold/40 mx-auto mb-3" />
        <p className="font-sans text-[0.55rem] tracking-[0.2em] uppercase text-skillet-cream/30 rotate-90 origin-center translate-y-6">
          Scroll
        </p>
      </div>
    </section>
  );
}
