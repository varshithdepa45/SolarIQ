import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";

import { Providers } from "@/components/shared/providers";
import { isClerkConfigured } from "@/lib/auth-config";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: "HelioMind AI — Rooftop Solar Intelligence",
    template: "%s · HelioMind AI",
  },
  description:
    "AI-powered rooftop analysis, electricity bill OCR, and weather-aware solar recommendations.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "HelioMind AI",
    description: "AI-powered rooftop solar intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const shell = (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${inter.variable} relative min-h-screen bg-background font-sans antialiased`}
      >
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-50 bg-gradient-to-b from-background via-background to-background"
        />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 -z-40 h-[600px] bg-helio-glow opacity-40"
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );

  // Skip ClerkProvider when keys aren't configured — lets the marketing site
  // render without a real Clerk app. Set real keys in .env.local to enable auth.
  if (!isClerkConfigured) {
    return shell;
  }

  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#FFB300",
          colorBackground: "#0B0F19",
          colorText: "#F8FAFC",
          borderRadius: "0.75rem",
        },
      }}
    >
      {shell}
    </ClerkProvider>
  );
}
