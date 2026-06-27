"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/lib/store/cart";
import { CartItem } from "@/components/cart/CartItem";

export function CartSidebar() {
  const items = useCartStore((s) => s.items);
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const clearCart = useCartStore((s) => s.clearCart);

  const serviceCharge = totalPrice * 0.1;
  const sst = totalPrice * 0.06;
  const grandTotal = totalPrice + serviceCharge + sst;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        className="w-full sm:w-[400px] p-0 bg-skillet-white border-l border-skillet-ink/10 flex flex-col"
      >
        <SheetHeader className="px-6 py-5 border-b border-skillet-ink/10">
          <SheetTitle className="font-heading font-light text-skillet-ink text-xl tracking-wide">
            Your Order
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <ShoppingBag className="size-10 text-skillet-ink/20 mb-4" />
              <p className="font-heading font-light text-skillet-ink text-lg mb-2">
                Your cart is empty
              </p>
              <p className="font-sans text-xs text-skillet-ink/50 mb-6">
                Browse our menu and add dishes you&apos;d like to pre-order for your reservation.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={closeCart}
                asChild
                className="border-skillet-ink/30 text-skillet-ink hover:bg-skillet-ink hover:text-skillet-cream text-xs tracking-widest uppercase"
              >
                <Link href="/menu">View Menu</Link>
              </Button>
            </div>
          ) : (
            <div className="py-2">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-skillet-ink/10 space-y-4 bg-skillet-white">
            <div className="space-y-2">
              <div className="flex justify-between font-sans text-xs text-skillet-ink/60">
                <span>Subtotal</span>
                <span>RM {totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-sans text-xs text-skillet-ink/60">
                <span>Service Charge (10%)</span>
                <span>RM {serviceCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-sans text-xs text-skillet-ink/60">
                <span>SST (6%)</span>
                <span>RM {sst.toFixed(2)}</span>
              </div>
              <Separator className="bg-skillet-ink/10" />
              <div className="flex justify-between font-sans text-sm font-medium text-skillet-ink">
                <span>Total</span>
                <span>RM {grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <p className="font-sans text-[0.65rem] text-skillet-ink/40 leading-relaxed">
              All prices subject to 10% service charge &amp; applicable SST. Pre-order for your reservation — payment at the restaurant.
            </p>

            <div className="space-y-2">
              <Button
                className="w-full bg-skillet-burgundy hover:bg-skillet-burgundy/85 text-skillet-white font-sans text-xs tracking-[0.12em] uppercase h-11 rounded-none"
                onClick={closeCart}
                asChild
              >
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="w-full text-skillet-ink/40 hover:text-skillet-ink hover:bg-transparent font-sans text-xs"
              >
                Clear Cart
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
