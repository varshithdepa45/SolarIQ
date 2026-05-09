"use client";

import { Receipt } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/dashboard/empty-state";

export default function BillsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Electricity Bills
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload a bill image — we&apos;ll OCR usage, tariff, and billing cycle.
        </p>
      </header>

      <EmptyState
        icon={Receipt}
        title="No bills uploaded yet"
        description="We accept scanned PDFs and photos. Bills are encrypted at rest and never used for training."
        action={<Button variant="glow">Upload a bill</Button>}
      />
    </div>
  );
}
