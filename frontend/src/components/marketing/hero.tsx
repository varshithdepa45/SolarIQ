"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GradientText } from "@/components/shared/gradient-text";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { AnimatedGrid } from "@/components/shared/animated-grid";
import { HeroVisual } from "@/components/marketing/hero-visual";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <AuroraBackground />
      <AnimatedGrid />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <Badge variant="primary">
            <Sparkles className="h-3 w-3" />
            AI Climate-Tech Platform
          </Badge>

          <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Rooftop solar intelligence,{" "}
            <GradientText>reimagined with AI.</GradientText>
          </h1>

          <p className="mt-6 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
            HelioMind analyses your rooftop, parses your bills, and predicts the cleanest,
            fastest path to going solar — in under sixty seconds.
          </p>

          <div className="mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="xl" variant="glow" className="w-full sm:w-auto">
              <Link href="/sign-up">
                Start free analysis
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline" className="w-full sm:w-auto">
              <Link href="#how-it-works">See how it works</Link>
            </Button>
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
            No credit card required · Free for the first 50 scans
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-20"
        >
          <HeroVisual />
        </motion.div>
      </Container>
    </section>
  );
}
