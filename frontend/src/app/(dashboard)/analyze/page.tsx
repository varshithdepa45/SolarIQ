"use client";

import { Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/dashboard/empty-state";

export default function AnalyzePage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Rooftop Analysis
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload a rooftop image — we&apos;ll run YOLOv8 segmentation and produce a
          suitability score.
        </p>
      </header>

      <EmptyState
        icon={Upload}
        title="Drop a rooftop image"
        description="JPG or PNG, up to 10 MB. Drone, satellite, or phone photos all work."
        action={
          <Button variant="glow" size="lg">
            <Upload className="h-4 w-4" />
            Upload image
          </Button>
        }
      />
    </div>
  );
}
