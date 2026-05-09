import Link from "next/link";

import { AuroraBackground } from "@/components/shared/aurora-background";
import { AnimatedGrid } from "@/components/shared/animated-grid";
import { Logo } from "@/components/shared/logo";

/**
 * Auth shell — full-bleed glass card centered against an aurora backdrop.
 * Brand-consistent with the marketing hero.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <AuroraBackground />
      <AnimatedGrid />

      <header className="relative z-10 px-6 py-5">
        <Logo />
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
        {children}
      </main>

      <footer className="relative z-10 px-6 py-5 text-center text-xs text-muted-foreground">
        ©  {new Date().getFullYear()} HelioMind AI ·{" "}
        <Link href="/" className="hover:text-foreground">
          back to home
        </Link>
      </footer>
    </div>
  );
}
