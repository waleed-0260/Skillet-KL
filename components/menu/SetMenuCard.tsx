"use client";

import { useState } from "react";
import { Check, Plus, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import type { SetMenu } from "@/types";
import { cn } from "@/lib/utils";

interface SetMenuCardProps {
  menu: SetMenu;
}

export function SetMenuCard({ menu }: SetMenuCardProps) {
  const addToCart = useCartStore((s) => s.addToCart);
  const [added, setAdded] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);

  const toggleExpand = (label: string) => {
    setExpanded((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const handleAdd = () => {
    addToCart({
      id: menu.id,
      name: menu.name,
      price: menu.pricePerPerson,
      image: menu.image,
      category: "Set Menu",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <div className="bg-skillet-white border border-skillet-ink/8">
      <div className="relative h-52 overflow-hidden">
        <img
          src={menu.image}
          alt={menu.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-skillet-ink/70 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6">
          <p className="font-sans text-[0.6rem] tracking-[0.18em] uppercase text-skillet-gold mb-1">
            Set Menu
          </p>
          <h3 className="font-heading font-light text-skillet-white text-2xl">
            {menu.name}
          </h3>
          <p className="font-sans text-xs text-skillet-white/70 mt-1">
            RM {menu.pricePerPerson} per person
          </p>
        </div>
      </div>

      <div className="p-6">
        <p className="font-sans text-xs text-skillet-ink/55 leading-relaxed mb-5">
          {menu.description}
        </p>

        <div className="space-y-1 mb-5">
          {menu.courses.map((course) => (
            <div key={course.label} className="border-b border-skillet-ink/8 last:border-0">
              <button
                onClick={() => toggleExpand(course.label)}
                className="flex items-center justify-between w-full py-3 text-left"
              >
                <span className="font-sans text-[0.65rem] tracking-[0.15em] uppercase text-skillet-ink/50 font-medium">
                  {course.label}
                </span>
                <ChevronDown
                  className={cn(
                    "size-3.5 text-skillet-ink/30 transition-transform duration-200",
                    expanded.includes(course.label) && "rotate-180"
                  )}
                />
              </button>

              {expanded.includes(course.label) && (
                <ul className="pb-3 space-y-2">
                  {course.items.map((item) => (
                    <li key={item.id} className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-skillet-gold mt-2 flex-shrink-0" />
                      <div>
                        <span className="font-sans text-xs text-skillet-ink">
                          {item.name}
                        </span>
                        {item.badge && (
                          <span className="ml-2 font-sans text-[0.6rem] text-skillet-burgundy">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {menu.beveragePairings && menu.beveragePairings.length > 0 && (
          <div className="mb-5 bg-skillet-cream/50 px-4 py-3">
            <p className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-skillet-gold mb-2">
              Beverage Pairing
            </p>
            {menu.beveragePairings.map((bp) => (
              <p key={bp.label} className="font-sans text-xs text-skillet-ink/60">
                {bp.label} — RM {bp.price}pp
              </p>
            ))}
          </div>
        )}

        <Button
          onClick={handleAdd}
          className={`w-full rounded-none font-sans text-[0.65rem] tracking-[0.12em] uppercase h-10 transition-all duration-300 ${
            added
              ? "bg-skillet-sage text-skillet-white border-0"
              : "bg-skillet-burgundy hover:bg-skillet-burgundy/85 text-skillet-white"
          }`}
        >
          {added ? (
            <>
              <Check className="size-3 mr-1.5" /> Added to Order
            </>
          ) : (
            <>
              <Plus className="size-3 mr-1.5" /> Add Set Menu — RM {menu.pricePerPerson}pp
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
