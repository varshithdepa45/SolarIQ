"use client";

import { motion } from "framer-motion";
import { Activity, Cpu, Sun, Zap } from "lucide-react";

/**
 * Hero centerpiece — a stylised "rooftop being scanned" mock.
 * Pure CSS + SVG, no real imagery, so it stays brand-consistent in either theme.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[16/10] w-full max-w-5xl">
      {/* Glow halo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-helio-glow opacity-80 blur-2xl"
      />

      {/* Frame */}
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border/60 bg-card/50 shadow-2xl shadow-helio-sun/10 backdrop-blur-xl">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-border/60 bg-background/40 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            heliomind.ai/dashboard/analyze
          </span>
          <span className="h-2.5 w-2.5" />
        </div>

        {/* Content */}
        <div className="grid h-[calc(100%-44px)] grid-cols-1 gap-4 p-4 lg:grid-cols-[1fr_320px]">
          {/* Rooftop scan canvas */}
          <div className="relative overflow-hidden rounded-xl border border-border/60 bg-gradient-to-br from-helio-night/40 via-helio-night/30 to-helio-sun/10">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-helio-grid [background-size:24px_24px] opacity-40" />
            {/* Rooftop polygon */}
            <svg
              viewBox="0 0 400 240"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="roof" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFB300" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FF6A00" stopOpacity="0.15" />
                </linearGradient>
                <linearGradient id="roof-stroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FFB300" />
                  <stop offset="100%" stopColor="#22D3A8" />
                </linearGradient>
              </defs>
              <motion.polygon
                points="80,170 200,80 320,170 200,200"
                fill="url(#roof)"
                stroke="url(#roof-stroke)"
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }}
              />
              {/* Detection corners */}
              {[
                { cx: 80, cy: 170 },
                { cx: 200, cy: 80 },
                { cx: 320, cy: 170 },
                { cx: 200, cy: 200 },
              ].map((p, i) => (
                <motion.circle
                  key={i}
                  cx={p.cx}
                  cy={p.cy}
                  r="5"
                  fill="#22D3A8"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.6, 1] }}
                  transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
                />
              ))}
            </svg>

            {/* Scan line */}
            <motion.div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-helio-sun to-transparent shadow-[0_0_16px_2px_rgba(255,179,0,0.6)]"
              initial={{ y: 0 }}
              animate={{ y: [0, 240, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating chip */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="absolute left-4 top-4 flex items-center gap-2 rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-[11px] backdrop-blur"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-helio-mint" />
              <span className="font-mono text-muted-foreground">YOLOv8 · live</span>
            </motion.div>
          </div>

          {/* Side stats */}
          <div className="flex flex-col gap-3">
            <StatCard
              icon={<Sun className="h-4 w-4" />}
              label="Usable area"
              value="42.7 m²"
              delay={1.2}
            />
            <StatCard
              icon={<Zap className="h-4 w-4" />}
              label="Suitability"
              value="81 / 100"
              delay={1.4}
              accent
            />
            <StatCard
              icon={<Activity className="h-4 w-4" />}
              label="Annual yield"
              value="6.8 MWh"
              delay={1.6}
            />
            <StatCard
              icon={<Cpu className="h-4 w-4" />}
              label="Recommended"
              value="5.4 kW"
              delay={1.8}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  delay,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delay: number;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`rounded-lg border bg-background/40 p-3 backdrop-blur ${
        accent ? "border-helio-sun/40 shadow-md shadow-helio-sun/10" : "border-border/60"
      }`}
    >
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
        <span className={accent ? "text-helio-sun" : ""}>{icon}</span>
        {label}
      </div>
      <div className="mt-1 text-xl font-semibold tracking-tight">{value}</div>
    </motion.div>
  );
}
