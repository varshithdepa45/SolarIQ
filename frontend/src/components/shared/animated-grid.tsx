import { cn } from "@/lib/utils/cn";

/**
 * Subtle dotted grid backdrop. Combine with AuroraBackground for depth.
 * The radial mask fades the grid toward the edges.
 */
export function AnimatedGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 bg-helio-grid [background-size:32px_32px]",
        "[mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]",
        "opacity-50 dark:opacity-30",
        className,
      )}
    />
  );
}
