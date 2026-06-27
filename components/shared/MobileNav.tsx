"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-skillet-cream hover:text-skillet-gold hover:bg-transparent"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-72 bg-skillet-ink border-r border-white/10 p-0"
      >
        <div className="flex flex-col h-full">
          <div className="px-8 py-10 border-b border-white/10">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="font-heading text-2xl font-light tracking-[0.15em] text-skillet-cream lowercase"
            >
              skillet
            </Link>
          </div>
          <nav className="flex-1 px-8 py-8">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-sans text-sm tracking-[0.12em] uppercase text-skillet-cream/70 hover:text-skillet-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-8 py-8 border-t border-white/10">
            <Link
              href="/reservations"
              onClick={() => setOpen(false)}
              className="block w-full text-center py-3 border border-skillet-gold text-skillet-gold font-sans text-xs tracking-[0.15em] uppercase hover:bg-skillet-gold hover:text-skillet-ink transition-colors duration-300"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
