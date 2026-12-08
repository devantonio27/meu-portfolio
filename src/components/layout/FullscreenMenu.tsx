import { useEffect, useRef } from "react";
import { menuItems, profile } from "~/data/profile";
import { useActiveSection } from "~/hooks/useActiveSection";
import { Button } from "~/components/ui/Button";
import { MonoLabel } from "~/components/ui/MonoLabel";
import { cn } from "~/lib/cn";
import { externalProps } from "~/lib/external";

const ids = menuItems.map((i) => i.id);
const focusable = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

type Props = { open: boolean; onClose: () => void };

export function FullscreenMenu({ open, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useActiveSection(ids);

  // Esc fecha, Tab fica preso no menu (mais o botão do header) e o foco volta ao fechar.
  useEffect(() => {
    if (!open) return;
    const toggle = document.querySelector<HTMLElement>("[data-menu-toggle]");
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !ref.current) return;
      const items = [...ref.current.querySelectorAll<HTMLElement>(focusable)];
      if (toggle) items.unshift(toggle);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      (toggle ?? previous)?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[45] overflow-y-auto bg-night text-white"
    >
      <div className="mx-auto grid min-h-full w-full max-w-[1320px] gap-16 px-6 pt-32 pb-28 md:px-12 lg:grid-cols-[1.4fr_1fr]">
        <nav aria-label="Menu principal">
          <ul className="flex flex-col">
            {menuItems.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={onClose}
                  className={cn(
                    "inline-flex min-h-11 items-start font-display text-menu leading-none font-normal transition-colors hover:text-orange",
                    active === item.id && "text-orange",
                  )}
                >
                  {item.label}
                  <sup className="ml-2 font-mono text-[11px] tracking-[1px] text-mist">
                    {String(i + 1).padStart(2, "0")}
                  </sup>
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.blogUrl}
                {...externalProps(profile.blogUrl)}
                className="inline-flex min-h-11 items-start font-display text-menu leading-none font-normal hover:text-orange"
              >
                Blog ↗
                <sup className="ml-2 font-mono text-[11px] tracking-[1px] text-mist">
                  {String(menuItems.length + 1).padStart(2, "0")}
                </sup>
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-10 lg:pt-4">
          <div className="flex flex-col gap-3">
            <MonoLabel className="text-mist">Diga olá</MonoLabel>
            <a href={`mailto:${profile.email}`} className="text-lg underline underline-offset-4">
              {profile.email}
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <MonoLabel className="text-mist">Em outros lugares</MonoLabel>
            <ul className="flex flex-col gap-1">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...externalProps(s.href)}
                    className="inline-flex min-h-11 items-center text-lg hover:text-orange"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Button href={profile.bookingUrl} variant="accent" className="self-start">
            Agendar conversa
          </Button>
        </div>
      </div>
    </div>
  );
}
