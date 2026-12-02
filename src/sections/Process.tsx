import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { processTitle, steps } from "~/data/process";
import { stack } from "~/data/stack";
import { BuiltWithCard } from "~/components/ui/BuiltWithCard";
import { Container } from "~/components/ui/Container";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { TechPill } from "~/components/ui/TechPill";
import { cn } from "~/lib/cn";

gsap.registerPlugin(ScrollTrigger);

const techs = stack.flatMap((g) => g.items);

export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-fade]", {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });
        // A etapa ativa acompanha a rolagem pela lista de etapas.
        ScrollTrigger.create({
          trigger: "[data-steps]",
          start: "top 70%",
          end: "bottom 40%",
          onUpdate: (self) =>
            setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="processo"
      className="bg-paper py-[clamp(96px,12vw,160px)] text-graphite"
    >
      <Container>
        <div data-fade>
          <Eyebrow>05 — Processo</Eyebrow>
          <h2 className="mt-6 font-display text-section-md leading-[1.1] font-medium tracking-[-0.02em]">
            {processTitle}
          </h2>
        </div>

        <ol data-steps className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span
            aria-hidden
            className="absolute top-6 right-[12%] left-6 hidden border-t-2 border-dashed border-[var(--line-light)] md:block"
          />
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} data-fade className="relative flex flex-col gap-4">
                <span
                  className={cn(
                    "grid size-12 place-items-center rounded-[14px] transition-colors duration-300",
                    i === active ? "bg-orange text-night" : "bg-white text-graphite shadow-pill",
                  )}
                >
                  <Icon size={20} strokeWidth={2.2} aria-hidden />
                </span>
                <h3 className="font-display text-xl font-medium tracking-[-0.02em]">
                  <span className="mr-2 font-mono text-[11px] text-slate">0{i + 1}</span>
                  {s.title}
                </h3>
                <p className="max-w-[28ch] text-sm leading-[1.6] text-slate">{s.text}</p>
              </li>
            );
          })}
        </ol>

        <ul data-fade className="mt-16 flex flex-wrap gap-3" aria-label="Tecnologias">
          {techs.map((t) => (
            <li key={t.name}>
              <TechPill tech={t} />
            </li>
          ))}
        </ul>

        <BuiltWithCard data-fade className="mt-12 max-w-[560px]" />
      </Container>
    </section>
  );
}
