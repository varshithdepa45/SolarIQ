import { SignIn } from "@clerk/nextjs";

import { ClerkNotConfigured } from "@/components/shared/clerk-not-configured";
import { isClerkConfigured } from "@/lib/auth-config";

export default function SignInPage() {
  if (!isClerkConfigured) return <ClerkNotConfigured />;

  return (
    <div className="w-full max-w-md">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to continue your solar analysis.
        </p>
      </div>
      <SignIn appearance={{ elements: { rootBox: "mx-auto", card: "shadow-2xl" } }} />
    </div>
  );
}
