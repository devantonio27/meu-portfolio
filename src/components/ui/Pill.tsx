import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

type Props = ComponentProps<"span"> & { marker?: boolean };

/** Pílula de status: branca, sombra suave, marcador quadrado laranja. */
export function Pill({ className, marker = true, children, ...props }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-graphite shadow-pill",
        className,
      )}
      {...props}
    >
      {marker && <span aria-hidden className="size-1.5 bg-orange" />}
      {children}
    </span>
  );
}
