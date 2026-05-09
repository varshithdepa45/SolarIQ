"use client";

import { BarChart3 } from "lucide-react";

import { EmptyState } from "@/components/dashboard/empty-state";

export default function InsightsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Insights</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Savings projections, ROI, and carbon offset across the system lifetime.
        </p>
      </header>

      <EmptyState
        icon={BarChart3}
        title="Insights unlock after your first analysis"
        description="Run a rooftop scan and upload a bill — your dashboard will populate automatically."
      />
    </div>
  );
}
