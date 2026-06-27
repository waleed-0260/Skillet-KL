"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import type { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeFromCart = useCartStore((s) => s.removeFromCart);

  return (
    <div className="flex gap-3 py-4 border-b border-skillet-ink/10 last:border-0">
      <div className="relative w-16 h-16 flex-shrink-0 overflow-hidden rounded">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-heading font-light text-skillet-ink text-sm leading-tight mb-1 truncate">
          {item.name}
        </p>
        <p className="font-sans text-xs text-skillet-ink/50 mb-2">{item.category}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon-xs"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="size-6 border-skillet-ink/20 text-skillet-ink hover:bg-skillet-ink hover:text-skillet-cream"
              aria-label="Decrease quantity"
            >
              <Minus className="size-3" />
            </Button>
            <span className="font-sans text-xs w-5 text-center text-skillet-ink font-medium">
              {item.quantity}
            </span>
            <Button
              variant="outline"
              size="icon-xs"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="size-6 border-skillet-ink/20 text-skillet-ink hover:bg-skillet-ink hover:text-skillet-cream"
              aria-label="Increase quantity"
            >
              <Plus className="size-3" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-sans text-xs font-medium text-skillet-ink">
              RM {(item.price * item.quantity).toFixed(0)}
            </span>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => removeFromCart(item.id)}
              className="size-6 text-skillet-ink/30 hover:text-skillet-burgundy hover:bg-transparent"
              aria-label="Remove item"
            >
              <Trash2 className="size-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
