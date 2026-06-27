"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import type { Dish } from "@/types";

interface DishCardProps {
  dish: Dish;
  compact?: boolean;
}

export function DishCard({ dish, compact = false }: DishCardProps) {
  const addToCart = useCartStore((s) => s.addToCart);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart({
      id: dish.id,
      name: dish.name,
      price: dish.price || 0,
      image: dish.image,
      category: dish.category,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-skillet-white overflow-hidden"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {dish.badge && (
          <span className="absolute top-3 right-3 bg-skillet-ink/80 text-skillet-gold font-sans text-[0.6rem] tracking-widest uppercase px-2 py-1">
            {dish.badge}
          </span>
        )}
      </div>

      <div className={compact ? "p-4" : "p-5"}>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading font-light text-skillet-ink leading-tight text-lg">
            {dish.name}
          </h3>
          {dish.price > 0 && (
            <span className="font-sans text-xs font-medium text-skillet-ink/60 whitespace-nowrap mt-1">
              RM {dish.price}
            </span>
          )}
        </div>

        {dish.supplement && (
          <p className="font-sans text-[0.65rem] text-skillet-burgundy tracking-wide mb-2">
            +RM{dish.supplement} supplement
          </p>
        )}

        {!compact && (
          <p className="font-sans text-xs text-skillet-ink/55 leading-relaxed mb-4">
            {dish.description}
          </p>
        )}

        {dish.price > 0 && (
          <Button
            size="sm"
            onClick={handleAdd}
            className={`w-full rounded-none font-sans text-[0.65rem] tracking-[0.12em] uppercase h-8 transition-all duration-300 ${
              added
                ? "bg-skillet-sage text-skillet-white border-0"
                : "bg-transparent border border-skillet-ink/30 text-skillet-ink hover:bg-skillet-ink hover:text-skillet-cream"
            }`}
          >
            {added ? (
              <>
                <Check className="size-3 mr-1.5" /> Added
              </>
            ) : (
              <>
                <Plus className="size-3 mr-1.5" /> Add to Order
              </>
            )}
          </Button>
        )}
      </div>
    </motion.div>
  );
}
