"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const lunchSlots = ["12:00 pm", "12:30 pm", "1:00 pm", "1:30 pm", "2:00 pm", "2:30 pm"];
const dinnerSlots = ["6:00 pm", "6:30 pm", "7:00 pm", "7:30 pm", "8:00 pm", "8:30 pm", "9:00 pm"];

function getDayOfWeek(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { weekday: "long" });
}

function getAvailableSlots(dateStr: string): string[] {
  const day = getDayOfWeek(dateStr);
  if (day === "Monday") return [];
  if (["Tuesday", "Wednesday"].includes(day)) return dinnerSlots;
  return [...lunchSlots, ...dinnerSlots];
}

export default function ReservationsPage() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", date: "", time: "",
    partySize: "2", menuPreference: "", dietaryNotes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const availableSlots = getAvailableSlots(form.date);
  const day = getDayOfWeek(form.date);
  const isClosed = form.date && day === "Monday";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-skillet-cream pt-24">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <FadeReveal>
          <SectionHeading
            label="Reservations"
            title="Secure your table"
            subtitle="We recommend booking at least 48 hours in advance. For parties of 6 or more, please contact us directly."
            center
            className="mb-12"
          />
        </FadeReveal>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center py-16 bg-skillet-white border border-skillet-ink/10"
            >
              <div className="w-14 h-14 rounded-full bg-skillet-sage/20 flex items-center justify-center mx-auto mb-6">
                <Check className="size-6 text-skillet-sage" />
              </div>
              <p className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-skillet-gold mb-3">
                Confirmed
              </p>
              <h2 className="font-heading font-light text-skillet-ink text-2xl mb-4">
                We look forward to welcoming you
              </h2>
              <div className="text-skillet-ink/50 font-sans text-xs space-y-1 mb-8">
                <p>{form.name} · Party of {form.partySize}</p>
                <p>{form.date} at {form.time}</p>
                {form.menuPreference && <p>Menu: {form.menuPreference}</p>}
              </div>
              <p className="font-sans text-xs text-skillet-ink/40 max-w-xs mx-auto leading-relaxed">
                A confirmation will be sent to {form.email}. Should you need to amend or cancel, please contact us at least 24 hours in advance.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <FadeReveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                      Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 transition-colors"
                      placeholder="+60 12 345 6789"
                    />
                  </div>
                </div>
              </FadeReveal>

              <FadeReveal delay={0.05}>
                <div>
                  <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </FadeReveal>

              <FadeReveal delay={0.08}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                      Date *
                    </label>
                    <input
                      required
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value, time: "" })}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 transition-colors"
                    />
                    {isClosed && (
                      <p className="mt-1.5 font-sans text-[0.65rem] text-skillet-burgundy">
                        We are closed on Mondays. Please choose another date.
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                      Party Size *
                    </label>
                    <select
                      required
                      value={form.partySize}
                      onChange={(e) => setForm({ ...form, partySize: e.target.value })}
                      className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 transition-colors appearance-none"
                    >
                      {[1,2,3,4,5,6,7,8].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </FadeReveal>

              <FadeReveal delay={0.1}>
                <div>
                  <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                    Time *
                  </label>
                  {!form.date ? (
                    <p className="font-sans text-xs text-skillet-ink/40 py-3">
                      Select a date to see available times.
                    </p>
                  ) : isClosed ? null : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm({ ...form, time: slot })}
                          className={`py-2.5 font-sans text-xs border transition-colors duration-200 ${
                            form.time === slot
                              ? "bg-skillet-burgundy border-skillet-burgundy text-skillet-cream"
                              : "bg-skillet-white border-skillet-ink/15 text-skillet-ink/70 hover:border-skillet-ink/40"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </FadeReveal>

              <FadeReveal delay={0.12}>
                <div>
                  <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                    Menu Preference
                  </label>
                  <select
                    value={form.menuPreference}
                    onChange={(e) => setForm({ ...form, menuPreference: e.target.value })}
                    className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 transition-colors appearance-none"
                  >
                    <option value="">No preference / decide on arrival</option>
                    <option value="À La Carte">À La Carte</option>
                    <option value="Spring Discovery Menu">Spring Discovery Menu (RM430pp)</option>
                    <option value="Spring Degustation Menu">Spring Degustation Menu (RM530pp)</option>
                  </select>
                </div>
              </FadeReveal>

              <FadeReveal delay={0.14}>
                <div>
                  <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                    Dietary Requirements &amp; Special Requests
                  </label>
                  <textarea
                    value={form.dietaryNotes}
                    onChange={(e) => setForm({ ...form, dietaryNotes: e.target.value })}
                    rows={4}
                    className="w-full bg-skillet-white border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 transition-colors resize-none"
                    placeholder="Allergies, dietary restrictions, special occasions..."
                  />
                </div>
              </FadeReveal>

              <FadeReveal delay={0.16}>
                <Button
                  type="submit"
                  disabled={!form.name || !form.email || !form.phone || !form.date || !form.time || !!isClosed}
                  className="w-full bg-skillet-burgundy hover:bg-skillet-burgundy/85 text-skillet-cream font-sans text-xs tracking-[0.14em] uppercase h-12 rounded-none disabled:opacity-40"
                >
                  Request Reservation
                </Button>
                <p className="font-sans text-[0.65rem] text-skillet-ink/40 text-center mt-3">
                  Reservations are confirmed by email within 24 hours.
                </p>
              </FadeReveal>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
