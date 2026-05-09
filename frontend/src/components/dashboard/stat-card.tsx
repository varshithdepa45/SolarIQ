"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils/cn";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  delta?: string;
  accent?: boolean;
  index?: number;
}

export function StatCard({
  icon: Icon,
  label,
  value,
  delta,
  accent,
  index = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={cn(
        "rounded-xl border bg-card/40 p-5 backdrop-blur-xl",
        accent
          ? "border-helio-sun/40 shadow-md shadow-helio-sun/10"
          : "border-border/60",
      )}
    >
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
        <span
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-md border border-border/60 bg-background/60",
            accent && "border-helio-sun/40 text-helio-sun",
          )}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        {label}
      </div>
      <div className="mt-3 text-2xl font-semibold tracking-tight">{value}</div>
      {delta && (
        <div
          className={cn(
            "mt-1 text-xs",
            accent ? "text-helio-sun" : "text-helio-mint",
          )}
        >
          {delta}
        </div>
      )}
    </motion.div>
  );
}
