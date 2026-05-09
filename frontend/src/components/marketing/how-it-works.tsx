"use client";

import { motion } from "framer-motion";
import { Camera, Brain, BarChart3, Sun } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/shared/section-heading";

const steps = [
  {
    icon: Camera,
    title: "Upload your rooftop",
    description:
      "A single image — drone, satellite, or phone — is all we need to start.",
  },
  {
    icon: Brain,
    title: "AI analyses the geometry",
    description:
      "Computer vision detects usable area, obstructions, tilt, and orientation.",
  },
  {
    icon: BarChart3,
    title: "Bills meet weather data",
    description:
      "OCR'd consumption is paired with localised irradiance to model real yield.",
  },
  {
    icon: Sun,
    title: "Get your solar plan",
    description:
      "A pay-per-watt recommendation, ROI, and carbon offset — ready to share.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Workflow"
          title={
            <>
              From rooftop to ROI in{" "}
              <span className="text-helio-mint">four steps</span>.
            </>
          }
          description="Built to feel instant. Built to be trusted."
        />

        <div className="relative mt-20">
          {/* Connecting line */}
          <div
            aria-hidden
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-helio-sun/40 to-transparent lg:block"
          />

          <ol className="grid gap-8 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-xl">
                  {/* step number */}
                  <span className="absolute right-4 top-4 font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-helio-sun/30 bg-helio-sun/10 text-helio-sun">
                    <s.icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
