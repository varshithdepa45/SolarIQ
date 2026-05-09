/** Marketing-site navigation items — anchors point to landing-page sections. */
export const marketingNavItems = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#preview", label: "Preview" },
  { href: "/#pricing", label: "Pricing" },
] as const;

/** Authenticated dashboard navigation. */
export const dashboardNavItems = [
  { href: "/dashboard", label: "Overview", icon: "LayoutDashboard" },
  { href: "/analyze",   label: "Rooftop Analysis", icon: "ScanSearch" },
  { href: "/bills",     label: "Bills", icon: "Receipt" },
  { href: "/insights",  label: "Insights", icon: "BarChart3" },
  { href: "/chat",      label: "AI Assistant", icon: "Sparkles" },
  { href: "/settings",  label: "Settings", icon: "Settings" },
] as const;
