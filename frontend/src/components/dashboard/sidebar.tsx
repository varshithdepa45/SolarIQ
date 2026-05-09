"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  LayoutDashboard,
  Receipt,
  ScanSearch,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { Logo } from "@/components/shared/logo";
import { cn } from "@/lib/utils/cn";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  ScanSearch,
  Receipt,
  BarChart3,
  Sparkles,
  Settings,
};

const items = [
  { href: "/dashboard", label: "Overview", icon: "LayoutDashboard" },
  { href: "/analyze", label: "Rooftop Analysis", icon: "ScanSearch" },
  { href: "/bills", label: "Bills", icon: "Receipt" },
  { href: "/insights", label: "Insights", icon: "BarChart3" },
  { href: "/chat", label: "AI Assistant", icon: "Sparkles" },
  { href: "/settings", label: "Settings", icon: "Settings" },
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-border/60 bg-card/30 backdrop-blur-xl lg:sticky lg:top-0 lg:flex">
      <div className="px-6 py-5">
        <Logo />
      </div>

      <div className="px-3">
        <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Workspace
        </div>
        <nav className="flex flex-col gap-1">
          {items.map((item) => {
            const Icon = iconMap[item.icon];
            const active =
              pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-helio-sun/10 text-helio-sun"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {active && (
                  <span
                    aria-hidden
                    className="absolute inset-y-1 left-0 w-0.5 rounded-full bg-helio-sun"
                  />
                )}
                {Icon && <Icon className="h-4 w-4" />}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-4">
        <div className="rounded-xl border border-border/60 bg-background/40 p-4 text-xs">
          <div className="mb-1 font-semibold">Free tier</div>
          <p className="text-muted-foreground">
            48 of 50 scans remaining this month.
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full w-[4%] rounded-full bg-helio-sun" />
          </div>
        </div>
      </div>
    </aside>
  );
}
