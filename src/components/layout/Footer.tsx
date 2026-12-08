import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { navItems, profile } from "~/data/profile";
import { useLocalTime } from "~/hooks/useLocalTime";
import { Container } from "~/components/ui/Container";
import { MonoLabel } from "~/components/ui/MonoLabel";
import { externalProps } from "~/lib/external";

export function Footer() {
  const time = useLocalTime(profile.timezone);
  const links = [...profile.socials, { label: "E-mail", href: `mailto:${profile.email}` }];
  return (
    <footer className="bg-night pt-20 pb-32 text-white">
      <Container>
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-medium">
            <span aria-hidden className="grid size-9 place-items-center rounded-full bg-graphite">
              <span className="size-2 bg-orange" />
            </span>
            {profile.handle}
          </Link>

          <nav aria-label="Rodapé">
            <ul className="flex flex-col gap-3 text-sm text-mist">
              {navItems.map((i) => (
                <li key={i.id}>
                  <a
                    href={`/#${i.id}`}
                    className="inline-flex min-h-8 items-center hover:text-white"
                  >
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-col gap-3 text-sm text-mist">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...externalProps(l.href)}
                  className="inline-flex min-h-8 items-center gap-1 hover:text-white"
                >
                  {l.label}
                  <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 md:flex-row">
          <MonoLabel className="text-mist">
            © {new Date().getFullYear()} {profile.name}
          </MonoLabel>
          <MonoLabel className="text-mist">
            {profile.city} {time} GMT−3
          </MonoLabel>
        </div>
      </Container>
    </footer>
  );
}
