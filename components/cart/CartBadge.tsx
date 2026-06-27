"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/lib/store/cart";

export function CartBadge() {
  const totalItems = useCartStore((s) => s.totalItems());

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.span
          key={totalItems}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-4 h-4 rounded-full bg-skillet-burgundy text-skillet-white font-sans text-[9px] font-semibold leading-none"
        >
          {totalItems > 9 ? "9+" : totalItems}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
