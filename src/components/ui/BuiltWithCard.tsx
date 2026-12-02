import type { ComponentProps } from "react";
import { builtWith } from "~/data/stack";
import { cn } from "~/lib/cn";

export function BuiltWithCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("rounded-[24px] bg-white p-6 shadow-card", className)} {...props}>
      <h3 className="font-display text-xl font-medium tracking-[-0.02em]">Construído com</h3>
      <ul className="mt-5 flex flex-col gap-4">
        {builtWith.map((t) => (
          <li key={t.name} className="flex items-center gap-3">
            {t.icon && (
              <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 fill-graphite">
                <path d={t.icon.path} />
              </svg>
            )}
            <span className="text-sm font-medium">{t.name}</span>
            <span className="text-[13px] text-slate">{t.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
