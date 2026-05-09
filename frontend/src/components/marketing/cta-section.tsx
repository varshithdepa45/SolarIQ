"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GradientText } from "@/components/shared/gradient-text";

export function CTASection() {
  return (
    <section className="relative py-24 sm:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 px-6 py-16 text-center backdrop-blur-xl sm:px-12 sm:py-24"
        >
          {/* Animated gradient background */}
          <motion.div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-90"
            style={{
              background:
                "conic-gradient(from 180deg at 50% 50%, rgba(255,179,0,0.15), rgba(255,106,0,0.15), rgba(34,211,168,0.12), rgba(255,179,0,0.15))",
            }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-helio-grid [background-size:32px_32px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
          />

          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
            Ready to see your roof's{" "}
            <GradientText>solar future</GradientText>?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
            Free for the first 50 scans. No credit card. Cancel anytime.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="xl" variant="glow">
              <Link href="/sign-up">
                Start free analysis
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <Link href="/sign-in">Sign in</Link>
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
