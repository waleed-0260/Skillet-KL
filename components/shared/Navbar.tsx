"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { CartBadge } from "@/components/cart/CartBadge";
import { MobileNav } from "@/components/shared/MobileNav";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const openCart = useCartStore((s) => s.openCart);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-skillet-ink",
        scrolled ? "shadow-lg py-3" : "py-4"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6">
        {/* Mobile hamburger */}
        <MobileNav />

        {/* Logo — left on desktop, centered on mobile */}
        <Link
          href="/"
          className="font-heading text-2xl font-light tracking-[0.18em] text-skillet-cream lowercase absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 shrink-0"
        >
          skillet
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-7 flex-1 justify-center">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "font-sans text-[0.68rem] tracking-[0.14em] uppercase transition-colors duration-200 pb-0.5",
                  pathname === link.href
                    ? "text-skillet-gold border-b border-skillet-gold/60"
                    : "text-skillet-cream/60 hover:text-skillet-cream"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: cart + reserve */}
        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={openCart}
            className="relative text-skillet-cream/70 hover:text-skillet-cream hover:bg-white/5"
            aria-label="Open cart"
          >
            <ShoppingCart className="size-5" />
            <CartBadge />
          </Button>

          <Link
            href="/reservations"
            className="hidden md:block text-[0.65rem] tracking-[0.14em] uppercase px-4 py-2 border border-skillet-gold/50 text-skillet-gold hover:bg-skillet-gold hover:text-skillet-ink transition-colors duration-250 font-sans"
          >
            Reserve
          </Link>
        </div>
      </nav>
    </header>
  );
}
