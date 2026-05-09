import Link from "next/link";

import { cn } from "@/lib/utils/cn";

interface LogoProps {
  href?: string;
  className?: string;
  showWordmark?: boolean;
}

/**
 * HelioMind logomark — a glowing solar gradient orb.
 * Used in the navbar, footer, and dashboard sidebar.
 */
export function Logo({ href = "/", className, showWordmark = true }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 transition-opacity hover:opacity-90",
        className,
      )}
      aria-label="HelioMind home"
    >
      <span className="relative flex h-8 w-8 items-center justify-center">
        <span className="absolute inset-0 animate-pulse rounded-lg bg-gradient-to-br from-helio-sun via-helio-ember to-helio-sun opacity-80 blur-md" />
        <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-helio-sun to-helio-ember shadow-inner shadow-white/30">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-white"
          >
            <circle cx="12" cy="12" r="4" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2v3" />
              <path d="M12 19v3" />
              <path d="M2 12h3" />
              <path d="M19 12h3" />
              <path d="M5 5l2 2" />
              <path d="M17 17l2 2" />
              <path d="M19 5l-2 2" />
              <path d="M7 17l-2 2" />
            </g>
          </svg>
        </span>
      </span>
      {showWordmark && (
        <span className="text-sm font-semibold tracking-tight">
          HelioMind
          <span className="ml-1 text-helio-sun">AI</span>
        </span>
      )}
    </Link>
  );
}
