import Link from "next/link";
import { KeyRound, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Shown on `/sign-in` and `/sign-up` when Clerk env vars are placeholder.
 * Tells the developer exactly how to wire up real keys.
 */
export function ClerkNotConfigured() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-border/60 bg-card/40 p-8 text-center backdrop-blur-xl">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-helio-sun/40 bg-helio-sun/10 text-helio-sun">
        <KeyRound className="h-5 w-5" />
      </div>

      <h1 className="text-xl font-semibold tracking-tight">
        Clerk isn&apos;t configured yet
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        The marketing site renders fine, but auth needs real Clerk keys.
        It&apos;s a 30-second setup.
      </p>

      <ol className="mx-auto mt-6 max-w-sm space-y-2 text-left text-sm text-muted-foreground">
        <li className="flex gap-2">
          <span className="font-mono text-helio-sun">1.</span>
          <span>
            Create an app at{" "}
            <a
              href="https://dashboard.clerk.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-foreground underline-offset-2 hover:underline"
            >
              dashboard.clerk.com
              <ExternalLink className="h-3 w-3" />
            </a>
          </span>
        </li>
        <li className="flex gap-2">
          <span className="font-mono text-helio-sun">2.</span>
          <span>
            Copy the <code className="rounded bg-secondary px-1 font-mono text-xs">pk_test_…</code>{" "}
            and <code className="rounded bg-secondary px-1 font-mono text-xs">sk_test_…</code> keys
          </span>
        </li>
        <li className="flex gap-2">
          <span className="font-mono text-helio-sun">3.</span>
          <span>
            Paste into <code className="rounded bg-secondary px-1 font-mono text-xs">frontend/.env.local</code>
          </span>
        </li>
        <li className="flex gap-2">
          <span className="font-mono text-helio-sun">4.</span>
          <span>Restart the dev server</span>
        </li>
      </ol>

      <Button asChild variant="outline" className="mt-8 w-full">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
