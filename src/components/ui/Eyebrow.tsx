import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

export function Eyebrow({ className, children, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 font-mono text-[11px] font-medium tracking-[1.5px] uppercase",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="size-1.5 bg-orange" />
      {children}
    </p>
  );
}
