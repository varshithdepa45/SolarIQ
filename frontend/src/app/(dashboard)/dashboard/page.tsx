"use client";

import Link from "next/link";
import { Activity, ScanSearch, Sun, TrendingUp, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/dashboard/stat-card";
import { EmptyState } from "@/components/dashboard/empty-state";

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge variant="primary">
            <span className="h-1.5 w-1.5 rounded-full bg-helio-sun" />
            Live
          </Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Welcome back ☀️
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Run an analysis to populate your solar cockpit.
          </p>
        </div>

        <Button asChild size="lg" variant="glow">
          <Link href="/analyze">
            <ScanSearch className="h-4 w-4" />
            New rooftop scan
          </Link>
        </Button>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Sun} label="Usable area" value="—" delta="No scans yet" index={0} />
        <StatCard
          icon={Zap}
          label="Suitability"
          value="—"
          delta="Awaiting input"
          accent
          index={1}
        />
        <StatCard icon={Activity} label="Annual yield" value="—" delta="—" index={2} />
        <StatCard icon={TrendingUp} label="Payback" value="—" delta="—" index={3} />
      </section>

      <EmptyState
        icon={ScanSearch}
        title="No analyses yet"
        description="Upload a rooftop image to run YOLOv8 segmentation, scoring, and pay-per-watt recommendations."
        action={
          <Button asChild variant="glow">
            <Link href="/analyze">Start your first scan</Link>
          </Button>
        }
      />
    </div>
  );
}
