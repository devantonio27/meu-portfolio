import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import retrato from "~/assets/retrato-bracos.webp?w=480;960;1061&format=avif;webp&as=picture";
import { heroContent, profile } from "~/data/profile";
import { heroBadges } from "~/data/stack";
import { Button } from "~/components/ui/Button";
import { MonoLabel } from "~/components/ui/MonoLabel";
import { Picture } from "~/components/ui/Picture";
import { Pill } from "~/components/ui/Pill";
import { TechBadge } from "~/components/ui/TechBadge";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from("[data-reveal='title'] > span", { yPercent: 100, duration: 1, stagger: 0.12 })
          .from(
            "[data-reveal='fade']",
            { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 },
            "-=0.6",
          )
          .from("[data-reveal='portrait']", { y: 40, opacity: 0, duration: 1 }, "<");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="hero"
      className="relative min-h-[max(100svh,760px)] overflow-hidden bg-[image:var(--hero-bg)]"
    >
      {/* Brilho + pontinhos, só na área do brilho */}
      <div aria-hidden className="absolute inset-0 bg-[image:var(--hero-glow)]" />
      <div
        aria-hidden
        className="halftone absolute inset-0 [mask-image:var(--hero-glow)] opacity-60"
      />

      {/* Título */}
      <div className="relative z-10 flex flex-col items-center px-6 pt-32 text-center md:px-12 md:pt-36">
        {/* No celular a pílula quebra em duas linhas (no lugar do "·") para não encostar nas margens */}
        <Pill data-reveal="fade" className="mb-6 max-sm:text-left">
          <span>
            {profile.role}, {profile.company}
            <span className="max-sm:hidden"> · </span>
            <br className="sm:hidden" />
            Desenvolvendo desde {profile.since}
          </span>
        </Pill>
        <h1 data-reveal="title" className="font-display">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="block text-hero-name leading-[0.95] font-medium tracking-[-0.04em]">
              {profile.name}
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="block text-hero-role leading-[0.95] font-light tracking-[-0.032em] text-slate">
              {profile.specialty}
            </span>
          </span>
        </h1>
      </div>

      {/* Retrato: na frente da segunda linha */}
      <div
        data-reveal="portrait"
        className="absolute bottom-0 left-1/2 z-20 h-[min(620px,70svh)] -translate-x-1/2"
      >
        <Picture
          picture={retrato}
          priority
          alt={`Retrato de ${profile.name} de braços cruzados, sorrindo`}
          sizes="(min-width: 768px) 530px, 70vw"
          className="h-full w-auto max-w-none object-contain object-bottom"
        />
      </div>

      {/* Lateral esquerda */}
      <div className="absolute bottom-28 left-6 z-30 hidden flex-col gap-5 md:flex lg:left-12">
        <div data-reveal="fade">
          <Pill>Disponível para novos projetos</Pill>
        </div>
        <ul data-reveal="fade" className="flex items-center" aria-label="Tecnologias">
          {heroBadges.map(
            (t, i) =>
              t.icon && (
                <li key={t.name} className={i ? "-ml-2" : ""}>
                  <TechBadge icon={t.icon} />
                </li>
              ),
          )}
        </ul>
      </div>

      {/* Lateral direita */}
      <div className="absolute right-6 bottom-28 z-30 hidden max-w-[300px] flex-col items-start gap-5 md:flex lg:right-12">
        <p data-reveal="fade" className="text-[15px] leading-[1.6] text-slate">
          {heroContent.intro}
        </p>
        <div data-reveal="fade" className="flex flex-col items-start gap-3">
          <Button href="#contato" arrow={false}>
            {heroContent.contactLabel}
            <ArrowRight size={16} strokeWidth={2.5} aria-hidden />
          </Button>
          <a
            href="#projetos"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4"
          >
            {heroContent.projectsLabel}
            <ArrowDown size={16} strokeWidth={2.5} aria-hidden />
          </a>
        </div>
      </div>

      {/* Rótulos mono */}
      <MonoLabel
        data-reveal="fade"
        className="absolute bottom-28 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2 text-slate md:flex lg:bottom-3"
      >
        <span aria-hidden className="h-4 w-0.5 bg-orange" />
        Role para baixo
      </MonoLabel>
      <MonoLabel
        data-reveal="fade"
        className="absolute top-1/2 right-3 z-30 hidden origin-center -rotate-90 text-slate xl:block"
      >
        Portfólio ’{profile.yearShort}
      </MonoLabel>
    </section>
  );
}
