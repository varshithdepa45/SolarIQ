"use client";

import { motion } from "framer-motion";

import { Container } from "@/components/ui/container";

const partners = [
  "TESLA",
  "ENPHASE",
  "SUNRUN",
  "SOLAREDGE",
  "VIVINT",
  "SUNPOWER",
] as const;

/** Subtle "trusted-by" rail. Pure type, no logos required. */
export function TrustBar() {
  return (
    <section className="border-y border-border/40 bg-background/40 py-10 backdrop-blur">
      <Container>
        <p className="text-center text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Built on data from the industry's leading systems
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-6 grid grid-cols-2 items-center gap-x-8 gap-y-4 sm:grid-cols-3 md:grid-cols-6"
        >
          {partners.map((p) => (
            <span
              key={p}
              className="text-center font-mono text-sm tracking-[0.25em] text-muted-foreground/70 transition-colors hover:text-foreground"
            >
              {p}
            </span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
