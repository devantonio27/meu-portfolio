import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

export function MonoLabel({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("font-mono text-[11px] font-normal tracking-[1px] uppercase", className)}
      {...props}
    />
  );
}
