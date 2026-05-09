"use client";

import {
  ScanSearch,
  Gauge,
  Receipt,
  CloudSun,
  Banknote,
  Sparkles,
  LineChart,
  ShieldCheck,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { FeatureCard } from "@/components/marketing/feature-card";

const features = [
  {
    icon: ScanSearch,
    title: "AI rooftop analysis",
    description:
      "YOLOv8 + OpenCV detect roof segments, obstructions, and usable area from a single image.",
  },
  {
    icon: Gauge,
    title: "Suitability scoring",
    description:
      "A 0–100 composite score blending area, tilt, shading, and local irradiance.",
  },
  {
    icon: Receipt,
    title: "Bill OCR",
    description:
      "Drop in your electricity bill — we extract usage, tariff, and billing cycle automatically.",
  },
  {
    icon: CloudSun,
    title: "Weather-aware",
    description:
      "Localised irradiance and seasonal yield projections built on real climate data.",
  },
  {
    icon: Banknote,
    title: "Pay-per-watt",
    description:
      "Transparent cost breakdowns by installed wattage — no opaque package pricing.",
  },
  {
    icon: LineChart,
    title: "Futuristic dashboard",
    description:
      "Animated insights for ROI, lifetime savings, and carbon offset across the system lifetime.",
  },
  {
    icon: Sparkles,
    title: "AI assistant",
    description:
      "Ask anything about your rooftop, bills, or recommendations — context-aware replies.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    description:
      "Clerk-backed auth, encrypted storage, and zero training on your data.",
  },
] as const;

export function FeaturesGrid() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              Everything you need to{" "}
              <span className="text-helio-sun">go solar with confidence</span>
            </>
          }
          description="Eight modules, one platform — from rooftop scan to ROI."
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
