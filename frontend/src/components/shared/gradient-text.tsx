import * as React from "react";

import { cn } from "@/lib/utils/cn";

/**
 * Multi-stop solar gradient text. Use for hero headlines and section accents.
 */
export function GradientText({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "bg-gradient-to-br from-helio-sun via-helio-ember to-helio-mint bg-clip-text text-transparent",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
