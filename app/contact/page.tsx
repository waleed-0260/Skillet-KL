"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-skillet-cream pt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <FadeReveal>
          <SectionHeading
            label="Contact"
            title="Get in touch"
            subtitle="For reservations, private dining, and group bookings — we are happy to help."
            center
            className="mb-14"
          />
        </FadeReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <FadeReveal>
            <div className="space-y-8">
              <div className="flex gap-5">
                <div className="w-10 h-10 flex items-center justify-center border border-skillet-gold/30 flex-shrink-0">
                  <MapPin className="size-4 text-skillet-gold" />
                </div>
                <div>
                  <p className="font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/40 mb-2">
                    Address
                  </p>
                  <address className="not-italic font-sans text-sm text-skillet-ink/70 leading-relaxed">
                    Level 8, Menara Hap Seng 3<br />
                    Jalan P. Ramlee, cnr. Jalan Sultan Ismail<br />
                    50450 Kuala Lumpur, Malaysia
                  </address>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-10 h-10 flex items-center justify-center border border-skillet-gold/30 flex-shrink-0">
                  <Phone className="size-4 text-skillet-gold" />
                </div>
                <div>
                  <p className="font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/40 mb-2">
                    Phone
                  </p>
                  <a href="tel:+60321010938" className="font-sans text-sm text-skillet-ink/70 hover:text-skillet-burgundy transition-colors">
                    +603 2101 0938
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-10 h-10 flex items-center justify-center border border-skillet-gold/30 flex-shrink-0">
                  <Mail className="size-4 text-skillet-gold" />
                </div>
                <div>
                  <p className="font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/40 mb-2">
                    Email
                  </p>
                  <a href="mailto:reservations@skillet.com.my" className="font-sans text-sm text-skillet-ink/70 hover:text-skillet-burgundy transition-colors">
                    reservations@skillet.com.my
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-10 h-10 flex items-center justify-center border border-skillet-gold/30 flex-shrink-0">
                  <Clock className="size-4 text-skillet-gold" />
                </div>
                <div>
                  <p className="font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/40 mb-2">
                    Hours
                  </p>
                  <ul className="space-y-2">
                    {[
                      { day: "Monday", time: "Closed" },
                      { day: "Tue – Wed", time: "6:00 pm – 10:00 pm" },
                      { day: "Thu – Sun", time: "12:00 pm – 3:00 pm · 6:00 pm – 10:00 pm" },
                    ].map((h) => (
                      <li key={h.day} className="flex gap-4 font-sans text-xs">
                        <span className="text-skillet-ink/40 w-20">{h.day}</span>
                        <span className="text-skillet-ink/70">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="aspect-video mt-6">
                <iframe
                  title="Skillet KL Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.7800673397383!2d101.70484431475614!3d3.154289697680946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc362a3a9de44f%3A0x2a9b82de3462b5a3!2sMenara%20Hap%20Seng%203!5e0!3m2!1sen!2smy!4v1690000000000!5m2!1sen!2smy"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </FadeReveal>

          <FadeReveal delay={0.12}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-16 bg-skillet-white border border-skillet-ink/10 flex flex-col items-center justify-center h-full"
                >
                  <div className="w-14 h-14 rounded-full bg-skillet-sage/20 flex items-center justify-center mb-6">
                    <Check className="size-6 text-skillet-sage" />
                  </div>
                  <p className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-skillet-gold mb-3">
                    Message Received
                  </p>
                  <h2 className="font-heading font-light text-skillet-ink text-xl mb-3">
                    Thank you, {form.name}.
                  </h2>
                  <p className="font-sans text-xs text-skillet-ink/50 max-w-xs text-center leading-relaxed">
                    We will be in touch at {form.email} within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5 bg-skillet-white border border-skillet-ink/10 p-8"
                >
                  <h3 className="font-heading font-light text-skillet-ink text-xl mb-6">
                    Send us a message
                  </h3>

                  {[
                    { label: "Name", field: "name", type: "text", placeholder: "Your name" },
                    { label: "Email", field: "email", type: "email", placeholder: "your@email.com" },
                    { label: "Subject", field: "subject", type: "text", placeholder: "How can we help?" },
                  ].map(({ label, field, type, placeholder }) => (
                    <div key={field}>
                      <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                        {label} *
                      </label>
                      <input
                        required
                        type={type}
                        value={form[field as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                        className="w-full bg-transparent border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 transition-colors"
                        placeholder={placeholder}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/50 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={5}
                      className="w-full bg-transparent border border-skillet-ink/15 px-4 py-3 font-sans text-sm text-skillet-ink focus:outline-none focus:border-skillet-burgundy/60 transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-skillet-ink hover:bg-skillet-ink/85 text-skillet-cream font-sans text-xs tracking-[0.14em] uppercase h-11 rounded-none"
                  >
                    Send Message
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </FadeReveal>
        </div>
      </div>
    </div>
  );
}
