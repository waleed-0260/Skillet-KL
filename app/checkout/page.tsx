"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShoppingBag, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/lib/store/cart";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const clearCart = useCartStore((s) => s.clearCart);

  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    reservationDate: "", reservationTime: "", specialRequests: "",
  });
  const [confirmed, setConfirmed] = useState(false);
  const [orderNumber] = useState(() => `SKL-${Date.now().toString(36).toUpperCase()}`);

  const serviceCharge = totalPrice * 0.1;
  const sst = totalPrice * 0.06;
  const grandTotal = totalPrice + serviceCharge + sst;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
    clearCart();
  };

  if (items.length === 0 && !confirmed) {
    return (
      <div className="min-h-screen bg-skillet-cream pt-24 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <ShoppingBag className="size-12 text-skillet-ink/20 mx-auto mb-4" />
          <p className="font-heading font-light text-skillet-ink text-xl mb-3">
            Your cart is empty
          </p>
          <p className="font-sans text-xs text-skillet-ink/50 mb-8">
            Add dishes from our menu to pre-order for your reservation.
          </p>
          <Button asChild className="bg-skillet-burgundy hover:bg-skillet-burgundy/85 text-skillet-cream rounded-none font-sans text-xs tracking-widest uppercase h-11">
            <Link href="/menu">Browse Menu</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-skillet-cream pt-24">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <AnimatePresence mode="wait">
          {confirmed ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center max-w-lg mx-auto py-16"
            >
              <div className="w-16 h-16 rounded-full bg-skillet-sage/20 flex items-center justify-center mx-auto mb-8">
                <Check className="size-7 text-skillet-sage" />
              </div>
              <p className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-skillet-gold mb-3">
                Pre-Order Confirmed
              </p>
              <h1 className="font-heading font-light text-skillet-ink text-3xl mb-4">
                We look forward to seeing you
              </h1>
              <p className="font-sans text-xs text-skillet-ink/50 mb-8 leading-relaxed">
                Thank you, {form.name}. Your pre-order for your reservation on {form.reservationDate} has been received. Our team will confirm your booking at {form.email} within 24 hours.
              </p>
              <div className="bg-skillet-white border border-skillet-ink/10 p-6 mb-8 text-left">
                <p className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-skillet-gold mb-4">
                  Order Reference
                </p>
                <p className="font-heading font-light text-skillet-ink text-xl mb-1">{orderNumber}</p>
                <p className="font-sans text-xs text-skillet-ink/40">{form.email}</p>
              </div>
              <div className="flex gap-3 justify-center">
                <Button asChild variant="outline" className="border-skillet-ink/30 text-skillet-ink hover:bg-skillet-ink hover:text-skillet-cream rounded-none font-sans text-xs tracking-widest uppercase h-10">
                  <Link href="/">Return Home</Link>
                </Button>
                <Button asChild className="bg-skillet-burgundy hover:bg-skillet-burgundy/85 text-skillet-cream rounded-none font-sans text-xs tracking-widest uppercase h-10">
                  <Link href="/menu">View Menu Again</Link>
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="checkout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <FadeReveal>
                <div className="flex items-center gap-4 mb-12">
                  <Link href="/menu" className="text-skillet-ink/40 hover:text-skillet-ink transition-colors">
                    <ArrowLeft className="size-4" />
                  </Link>
                  <SectionHeading
                    label="Pre-Order"
                    title="Complete your order"
                  />
                </div>
              </FadeReveal>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                <div className="lg:col-span-3">
                  <FadeReveal>
                    <h2 className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-skillet-ink/40 mb-6">
                      Reservation Details
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-5" id="checkout-form">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-sans text-[0.65rem] tracking-[0.12em] uppercase text-skillet-ink/50 mb-2">
                            Full Name *
                          </label>
                          <input
                            required
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60"
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-[0.65rem] tracking-[0.12em] uppercase text-skillet-ink/50 mb-2">
                            Phone *
                          </label>
                          <input
                            required
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60"
                            placeholder="+60 12 345 6789"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-sans text-[0.65rem] tracking-[0.12em] uppercase text-skillet-ink/50 mb-2">
                          Email *
                        </label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-sans text-[0.65rem] tracking-[0.12em] uppercase text-skillet-ink/50 mb-2">
                            Reservation Date *
                          </label>
                          <input
                            required
                            type="date"
                            value={form.reservationDate}
                            onChange={(e) => setForm({ ...form, reservationDate: e.target.value })}
                            min={new Date().toISOString().split("T")[0]}
                            className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-[0.65rem] tracking-[0.12em] uppercase text-skillet-ink/50 mb-2">
                            Preferred Time *
                          </label>
                          <input
                            required
                            type="time"
                            value={form.reservationTime}
                            onChange={(e) => setForm({ ...form, reservationTime: e.target.value })}
                            className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-sans text-[0.65rem] tracking-[0.12em] uppercase text-skillet-ink/50 mb-2">
                          Special Requests &amp; Allergies
                        </label>
                        <textarea
                          value={form.specialRequests}
                          onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                          rows={3}
                          className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 resize-none"
                          placeholder="Dietary restrictions, celebrations, special arrangements..."
                        />
                      </div>
                    </form>
                  </FadeReveal>
                </div>

                <div className="lg:col-span-2">
                  <FadeReveal delay={0.1}>
                    <div className="bg-skillet-white border border-skillet-ink/10 p-6 sticky top-24">
                      <h2 className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-skillet-ink/40 mb-5">
                        Order Summary
                      </h2>

                      <div className="space-y-3 mb-5">
                        {items.map((item) => (
                          <div key={item.id} className="flex gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 object-cover flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-heading font-light text-skillet-ink text-sm truncate">
                                {item.name}
                              </p>
                              <p className="font-sans text-xs text-skillet-ink/40">
                                ×{item.quantity}
                              </p>
                            </div>
                            <p className="font-sans text-xs text-skillet-ink font-medium">
                              RM {(item.price * item.quantity).toFixed(0)}
                            </p>
                          </div>
                        ))}
                      </div>

                      <Separator className="bg-skillet-ink/8 mb-4" />

                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between font-sans text-xs text-skillet-ink/50">
                          <span>Subtotal</span>
                          <span>RM {totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-sans text-xs text-skillet-ink/50">
                          <span>Service Charge (10%)</span>
                          <span>RM {serviceCharge.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-sans text-xs text-skillet-ink/50">
                          <span>SST (6%)</span>
                          <span>RM {sst.toFixed(2)}</span>
                        </div>
                        <Separator className="bg-skillet-ink/8" />
                        <div className="flex justify-between font-sans text-sm font-medium text-skillet-ink">
                          <span>Total</span>
                          <span>RM {grandTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      <p className="font-sans text-[0.6rem] text-skillet-ink/35 leading-relaxed mb-5">
                        This is a pre-order for your reservation. Payment is settled at the restaurant on the day of your visit.
                      </p>

                      <Button
                        type="submit"
                        form="checkout-form"
                        className="w-full bg-skillet-burgundy hover:bg-skillet-burgundy/85 text-skillet-cream font-sans text-xs tracking-[0.14em] uppercase h-11 rounded-none"
                      >
                        Place Pre-Order
                      </Button>
                    </div>
                  </FadeReveal>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
