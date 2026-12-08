import { Menu, X } from "lucide-react";
import { Link } from "react-router";
import { profile } from "~/data/profile";
import { useLocalTime } from "~/hooks/useLocalTime";
import { Button } from "~/components/ui/Button";
import { MonoLabel } from "~/components/ui/MonoLabel";

type Props = { menuOpen?: boolean; onToggleMenu?: () => void; dark?: boolean };

export function Header({ menuOpen = false, onToggleMenu, dark = false }: Props) {
  const time = useLocalTime(profile.timezone);
  return (
    <header
      className={`inset-x-0 top-0 z-[50] ${menuOpen ? "fixed" : "absolute"} ${dark ? "text-white" : "text-graphite"}`}
    >
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between px-6 py-6 md:px-12">
        <Link
          to="/"
          className="flex items-center gap-2 font-display text-lg font-medium"
          aria-label="Início"
        >
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-graphite">
            <span className="size-2 bg-orange" />
          </span>
          {profile.handle}
        </Link>

        <MonoLabel className="hidden items-center gap-2 lg:flex">
          <span aria-hidden className="size-1.5 bg-orange" />
          Disponível para novos projetos · {profile.city} {time} GMT−3
        </MonoLabel>

        <div className="flex items-center gap-3">
          <Button
            href={profile.whatsappUrl}
            variant={dark ? "primary-dark" : "primary"}
            className="hidden sm:inline-flex"
          >
            Vamos conversar
          </Button>
          <button
            type="button"
            data-menu-toggle
            onClick={onToggleMenu}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="grid size-11 place-items-center rounded-full border border-white/12 bg-graphite text-white"
          >
            {menuOpen ? <X size={18} strokeWidth={2.5} /> : <Menu size={18} strokeWidth={2.5} />}
          </button>
        </div>
      </div>
    </header>
  );
}
