import { Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export default function ChatPage() {
  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-6">
      <header>
        <Badge variant="accent">
          <Sparkles className="h-3 w-3" />
          AI Assistant
        </Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Ask anything about your solar plan
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Context-aware over your rooftop scans, bills, and recommendations.
        </p>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 bg-card/20 p-8 text-center backdrop-blur">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-helio-mint/40 bg-helio-mint/10 text-helio-mint">
          <Sparkles className="h-5 w-5" />
        </div>
        <p className="mt-5 max-w-md text-sm text-muted-foreground">
          Conversational layer is wired in Phase 3. For now, run a rooftop scan to give
          the assistant something to talk about.
        </p>
      </div>
    </div>
  );
}
