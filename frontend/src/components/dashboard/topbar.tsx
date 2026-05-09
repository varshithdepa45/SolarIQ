"use client";

import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { isClerkConfigured } from "@/lib/auth-config";

const titles: Record<string, string> = {
  "/dashboard": "Overview",
  "/analyze": "Rooftop Analysis",
  "/bills": "Electricity Bills",
  "/insights": "Insights",
  "/chat": "AI Assistant",
  "/settings": "Settings",
};

export function Topbar() {
  const pathname = usePathname() ?? "/dashboard";
  const title = titles[pathname] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/60 bg-background/70 px-6 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <h1 className="text-sm font-semibold tracking-tight">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-md border border-border/60 bg-background/60 px-3 py-1.5 text-xs text-muted-foreground sm:flex">
          <Search className="h-3.5 w-3.5" />
          <span>Search…</span>
          <kbd className="ml-2 rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px]">
            ⌘K
          </kbd>
        </div>
        <ThemeToggle />
        {isClerkConfigured && <UserButton afterSignOutUrl="/" />}
      </div>
    </header>
  );
}
