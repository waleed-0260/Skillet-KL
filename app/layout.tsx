import type { Metadata } from "next";
import { Cormorant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { CartSidebar } from "@/components/cart/CartSidebar";

const cormorant = Cormorant({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skillet KL — Modern European Fine Dining | Kuala Lumpur",
  description:
    "Michelin Selected 2024 · 2025 · 2026. Skillet KL is a modern European fine-dining restaurant in Menara Hap Seng 3, Kuala Lumpur, helmed by Executive Chef Raymond Tham.",
  openGraph: {
    title: "Skillet KL — Modern European Fine Dining",
    description:
      "Michelin Selected three years running. Seasonal European cuisine with local ingredient influences, in the heart of Kuala Lumpur.",
    siteName: "Skillet KL",
    locale: "en_MY",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-skillet-cream text-skillet-ink">
        <Navbar />
        <CartSidebar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
