"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils/cn";

export interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
  className?: string;
}

/** Glass card with hover-glow + scroll-fade. Reused across the features grid. */
export function FeatureCard({
  icon: Icon,
  title,
  description,
  index = 0,
  className,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-helio-sun/40 hover:shadow-lg hover:shadow-helio-sun/10",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-br from-helio-sun/0 via-helio-sun/0 to-helio-sun/0 opacity-0 transition-opacity duration-500 group-hover:from-helio-sun/10 group-hover:to-helio-mint/5 group-hover:opacity-100"
      />

      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/60 bg-background/60 text-helio-sun shadow-inner shadow-helio-sun/10 transition-colors group-hover:border-helio-sun/40">
        <Icon className="h-5 w-5" />
      </div>

      <h3 className="mt-5 text-base font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </motion.div>
  );
}
