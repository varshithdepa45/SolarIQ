/**
 * Single source of truth for "is Clerk wired up?".
 *
 * Evaluated at build time for client components (NEXT_PUBLIC_* gets inlined),
 * and at request time for server components. Either way, the value is stable
 * for the lifetime of the page render.
 */
const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

/**
 * Try to base64-decode the host portion of a Clerk publishable key.
 * Real keys look like `pk_test_<base64(frontend-api-host)>` — placeholder
 * keys we ship in `.env.local` decode to a host containing "replace-me".
 */
function decodedHost(k: string): string {
  try {
    const b64 = k.replace(/^pk_(test|live)_/, "");
    if (typeof atob === "function") return atob(b64);
    return Buffer.from(b64, "base64").toString("utf8");
  } catch {
    return "";
  }
}

export const isClerkConfigured = (() => {
  if (typeof key !== "string" || key.length === 0) return false;
  if (key.includes("replace-me") || key.includes("replace_me")) return false;
  const host = decodedHost(key).toLowerCase();
  if (host.includes("replace-me") || host.includes("placeholder")) return false;
  return true;
})();
