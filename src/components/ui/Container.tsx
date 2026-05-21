import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

/** Page-width container used by every section for consistent gutters. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12", className)}
      {...props}
    />
  );
}