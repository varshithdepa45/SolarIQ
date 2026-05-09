"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils/cn";

/**
 * Slowly-drifting aurora — three large blurred orbs that loop.
 * Drop into the top of any `relative` section for ambient lighting.
 */
export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <motion.div
        className="absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-helio-sun/30 blur-[120px]"
        animate={{ x: [0, 60, -40, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -top-24 right-1/4 h-[440px] w-[440px] rounded-full bg-helio-ember/25 blur-[120px]"
        animate={{ x: [0, -50, 40, 0], y: [0, 40, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-helio-mint/20 blur-[120px]"
        animate={{ x: [0, 30, -30, 0], y: [0, 20, -20, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
