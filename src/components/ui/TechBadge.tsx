import type { SimpleIcon } from "simple-icons";
import { cn } from "~/lib/cn";

export function TechBadge({ icon, className }: { icon: SimpleIcon; className?: string }) {
  return (
    <span
      title={icon.title}
      className={cn(
        "grid size-11 place-items-center rounded-full bg-white text-graphite shadow-pill",
        className,
      )}
    >
      <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" className="size-5 fill-current">
        <path d={icon.path} />
      </svg>
    </span>
  );
}
