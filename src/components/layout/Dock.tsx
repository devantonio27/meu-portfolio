import { ArrowUpRight } from "lucide-react";
import { navItems, profile } from "~/data/profile";
import { useActiveSection } from "~/hooks/useActiveSection";
import { cn } from "~/lib/cn";
import { externalProps } from "~/lib/external";

const ids = navItems.map((i) => i.id);

export function Dock() {
  const active = useActiveSection(ids);
  const item =
    "flex min-h-11 items-center rounded-full px-2 text-xs min-[360px]:px-2.5 font-medium whitespace-nowrap transition-colors sm:px-4 sm:text-[13px]";
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100vw-16px)] -translate-x-1/2 rounded-full border border-white/12 bg-graphite p-1 sm:bottom-7"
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
        {/* No celular o Blog fica só no menu, para o dock caber na tela */}
        <li className="hidden sm:block">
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
