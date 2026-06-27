import { MapPin, Phone, Clock } from "lucide-react";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function VisitUs() {
  return (
    <section className="py-24 bg-skillet-cream">
      <div className="max-w-7xl mx-auto px-6">
        <FadeReveal>
          <SectionHeading
            label="Visit Us"
            title="Find us in the heart of KL"
            className="mb-12"
          />
        </FadeReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <FadeReveal>
            <div className="space-y-8">
              <div className="flex gap-4">
                <MapPin className="size-4 text-skillet-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/40 mb-1">
                    Address
                  </p>
                  <address className="not-italic font-sans text-sm text-skillet-ink/70 leading-relaxed">
                    Level 8, Menara Hap Seng 3<br />
                    Jalan P. Ramlee (cnr. Jalan Sultan Ismail)<br />
                    50450 Kuala Lumpur, Malaysia
                  </address>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="size-4 text-skillet-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/40 mb-1">
                    Reservations
                  </p>
                  <a
                    href="tel:+60321010938"
                    className="font-sans text-sm text-skillet-ink/70 hover:text-skillet-burgundy transition-colors duration-200"
                  >
                    +603 2101 0938
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="size-4 text-skillet-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-sans text-[0.65rem] tracking-[0.14em] uppercase text-skillet-ink/40 mb-2">
                    Hours
                  </p>
                  <ul className="space-y-2">
                    {[
                      { day: "Monday", time: "Closed" },
                      { day: "Tuesday – Wednesday", time: "6:00 pm – 10:00 pm" },
                      { day: "Thursday – Sunday", time: "12:00 pm – 3:00 pm · 6:00 pm – 10:00 pm" },
                    ].map((h) => (
                      <li key={h.day} className="flex items-baseline gap-3">
                        <span className="font-sans text-xs text-skillet-ink/50 w-36 flex-shrink-0">
                          {h.day}
                        </span>
                        <span className="font-sans text-xs text-skillet-ink/70">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeReveal>

          <FadeReveal delay={0.15}>
            <div className="aspect-video bg-skillet-ink/10 overflow-hidden">
              <iframe
                title="Skillet KL Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.7800673397383!2d101.70484431475614!3d3.154289697680946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc362a3a9de44f%3A0x2a9b82de3462b5a3!2sMenara%20Hap%20Seng%203%2C%20Jln%20P.%20Ramlee%2C%20City%20Centre%2C%2050450%20Kuala%20Lumpur!5e0!3m2!1sen!2smy!4v1690000000000!5m2!1sen!2smy"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}
