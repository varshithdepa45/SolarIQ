import { cn } from "@/lib/utils/cn";

interface GlowOrbProps {
  className?: string;
  /** Tailwind size classes — defaults to a large soft orb. */
  size?: string;
  /** Color palette. */
  palette?: "sun" | "ember" | "mint";
}

const palettes = {
  sun: "rgba(255,179,0,0.45)",
  ember: "rgba(255,106,0,0.45)",
  mint: "rgba(34,211,168,0.35)",
} as const;

/**
 * Decorative blurred radial gradient. Place inside a `relative` parent
 * with `pointer-events-none` to add ambient glow behind hero/CTA content.
 */
export function GlowOrb({
  className,
  size = "h-[480px] w-[480px]",
  palette = "sun",
}: GlowOrbProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl",
        size,
        className,
      )}
      style={{
        background: `radial-gradient(closest-side, ${palettes[palette]}, transparent)`,
      }}
    />
  );
}
