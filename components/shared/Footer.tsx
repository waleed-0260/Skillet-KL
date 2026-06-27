import Link from "next/link";
import { Globe, ExternalLink } from "lucide-react";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday – Wednesday", time: "6:00 pm – 10:00 pm" },
  { day: "Thursday – Sunday", time: "12:00 pm – 3:00 pm  |  6:00 pm – 10:00 pm" },
];

export function Footer() {
  return (
    <footer className="bg-skillet-ink text-skillet-cream">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link
              href="/"
              className="font-heading text-3xl font-light tracking-[0.18em] text-skillet-cream lowercase block mb-4"
            >
              skillet
            </Link>
            <p className="font-sans text-xs text-skillet-cream/50 leading-relaxed mb-4">
              Modern European Fine Dining
              <br />
              Kuala Lumpur
            </p>
            <p className="font-sans text-[0.65rem] tracking-[0.1em] text-skillet-gold uppercase">
              Michelin Selected 2024 · 2025 · 2026
            </p>
          </div>

          <div>
            <h3 className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-skillet-gold mb-5">
              Navigate
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-xs text-skillet-cream/60 hover:text-skillet-cream transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-skillet-gold mb-5">
              Hours
            </h3>
            <ul className="space-y-3">
              {hours.map((h) => (
                <li key={h.day}>
                  <p className="font-sans text-xs text-skillet-cream/40 mb-0.5">{h.day}</p>
                  <p className="font-sans text-xs text-skillet-cream/70">{h.time}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-skillet-gold mb-5">
              Find Us
            </h3>
            <address className="not-italic font-sans text-xs text-skillet-cream/60 leading-relaxed mb-6">
              Level 8, Menara Hap Seng 3<br />
              Jalan P. Ramlee<br />
              50450 Kuala Lumpur<br />
              Malaysia
            </address>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/skillet_kl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-skillet-cream/40 hover:text-skillet-gold transition-colors duration-200"
              >
                <Globe className="size-4" />
              </a>
              <a
                href="https://www.facebook.com/skilletkl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-skillet-cream/40 hover:text-skillet-gold transition-colors duration-200"
              >
                <ExternalLink className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-sans text-[0.65rem] text-skillet-cream/30">
            © {new Date().getFullYear()} Skillet KL · Part of The KARLS Group
          </p>
          <p className="font-sans text-[0.65rem] text-skillet-cream/30">
            All prices subject to 10% service charge &amp; applicable SST
          </p>
        </div>
      </div>
    </footer>
  );
}
