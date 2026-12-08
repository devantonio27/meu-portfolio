import { ArrowUpRight } from "lucide-react";
import { navItems, profile } from "~/data/profile";
import { useActiveSection } from "~/hooks/useActiveSection";
import { cn } from "~/lib/cn";
import { externalProps } from "~/lib/external";

const ids = navItems.map((i) => i.id);

export function Dock() {
  const active = useActiveSection(ids);
  const item =
    "flex min-h-11 items-center rounded-full px-4 text-[13px] font-medium transition-colors";
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-7 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/12 bg-graphite p-1"
    >
      <ul className="flex items-center">
        {navItems.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`/#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                item,
                active === id ? "bg-white text-night" : "text-white hover:text-mist",
              )}
            >
              {label}
            </a>
          </li>
        ))}
        <li>
          <a
            href={profile.blogUrl}
            {...externalProps(profile.blogUrl)}
            className={cn(item, "gap-1 text-white hover:text-mist")}
          >
            Blog <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden />
          </a>
        </li>
      </ul>
    </nav>
  );
}
