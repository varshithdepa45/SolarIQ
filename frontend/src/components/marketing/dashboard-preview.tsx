"use client";

import { motion } from "framer-motion";
import { Activity, Sun, Zap, TrendingUp } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/shared/section-heading";

export function DashboardPreview() {
  return (
    <section id="preview" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Dashboard"
          title={
            <>
              A cockpit for{" "}
              <span className="text-helio-sun">solar intelligence</span>.
            </>
          }
          description="Live KPIs, animated insights, and a built-in AI assistant — all in one shell."
        />

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mt-16"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-helio-glow opacity-80 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 shadow-2xl shadow-helio-sun/10 backdrop-blur-xl">
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-border/60 bg-background/40 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                heliomind.ai/dashboard
              </span>
              <span className="h-2.5 w-2.5" />
            </div>

            {/* Body */}
            <div className="grid h-[520px] grid-cols-[200px_1fr]">
              {/* Sidebar */}
              <aside className="border-r border-border/60 bg-background/40 p-4">
                <div className="mb-6 flex items-center gap-2">
                  <span className="h-6 w-6 rounded-md bg-gradient-to-br from-helio-sun to-helio-ember" />
                  <span className="text-xs font-semibold">HelioMind</span>
                </div>
                <nav className="flex flex-col gap-1">
                  {["Overview", "Analyse", "Bills", "Insights", "Chat", "Settings"].map(
                    (item, i) => (
                      <span
                        key={item}
                        className={`rounded-md px-3 py-2 text-xs ${
                          i === 0
                            ? "bg-helio-sun/10 font-medium text-helio-sun"
                            : "text-muted-foreground"
                        }`}
                      >
                        {item}
                      </span>
                    ),
                  )}
                </nav>
              </aside>

              {/* Main */}
              <div className="space-y-4 overflow-hidden p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      Welcome back
                    </div>
                    <div className="mt-1 text-lg font-semibold">Your solar cockpit</div>
                  </div>
                  <div className="rounded-md border border-helio-mint/40 bg-helio-mint/10 px-3 py-1.5 text-[11px] text-helio-mint">
                    System healthy
                  </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-4 gap-3">
                  <PreviewStat
                    icon={<Sun className="h-3.5 w-3.5" />}
                    label="Usable area"
                    value="42.7 m²"
                    delta="+4.1%"
                  />
                  <PreviewStat
                    icon={<Zap className="h-3.5 w-3.5" />}
                    label="Suitability"
                    value="81 / 100"
                    delta="A-grade"
                    accent
                  />
                  <PreviewStat
                    icon={<Activity className="h-3.5 w-3.5" />}
                    label="Annual yield"
                    value="6.8 MWh"
                    delta="+12%"
                  />
                  <PreviewStat
                    icon={<TrendingUp className="h-3.5 w-3.5" />}
                    label="Payback"
                    value="6.2 yrs"
                    delta="-1.4y"
                  />
                </div>

                {/* Chart */}
                <div className="rounded-xl border border-border/60 bg-background/40 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-medium">Projected yield · 12 mo</span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      live
                    </span>
                  </div>
                  <PreviewChart />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function PreviewStat({
  icon,
  label,
  value,
  delta,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delta: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border bg-background/40 p-3 ${
        accent ? "border-helio-sun/40 shadow-md shadow-helio-sun/10" : "border-border/60"
      }`}
    >
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
        <span className={accent ? "text-helio-sun" : ""}>{icon}</span>
        {label}
      </div>
      <div className="mt-1 text-base font-semibold tracking-tight">{value}</div>
      <div className={`mt-0.5 text-[10px] ${accent ? "text-helio-sun" : "text-helio-mint"}`}>
        {delta}
      </div>
    </div>
  );
}

function PreviewChart() {
  // Animated SVG sparkline
  const points = [
    [0, 70],
    [10, 55],
    [20, 60],
    [30, 40],
    [40, 45],
    [50, 28],
    [60, 32],
    [70, 18],
    [80, 24],
    [90, 12],
    [100, 18],
  ] as const;
  const path = `M ${points.map(([x, y]) => `${x},${y}`).join(" L ")}`;
  const fill = `M ${points[0][0]},80 L ${points
    .map(([x, y]) => `${x},${y}`)
    .join(" L ")} L ${points[points.length - 1][0]},80 Z`;

  return (
    <svg viewBox="0 0 100 80" className="h-32 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB300" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFB300" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={fill}
        fill="url(#chart-fill)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
      />
      <motion.path
        d={path}
        fill="none"
        stroke="#FFB300"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.2, ease: "easeOut" }}
      />
    </svg>
  );
}
