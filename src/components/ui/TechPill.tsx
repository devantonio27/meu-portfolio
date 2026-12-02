import type { Tech } from "~/data/stack";
import { cn } from "~/lib/cn";

export function TechPill({ tech, className }: { tech: Tech; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-medium text-graphite shadow-pill",
        className,
      )}
    >
      {tech.icon && (
        <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-current">
          <path d={tech.icon.path} />
        </svg>
      )}
      {tech.name}
    </span>
  );
}
