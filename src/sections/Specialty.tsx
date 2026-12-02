import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import retrato from "~/assets/retrato.webp?w=240;480&format=avif;webp&as=picture";
import { specialty } from "~/data/specialty";
import { stack } from "~/data/stack";
import { Container } from "~/components/ui/Container";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { MonoLabel } from "~/components/ui/MonoLabel";
import { Picture } from "~/components/ui/Picture";
import { TechPill } from "~/components/ui/TechPill";

gsap.registerPlugin(ScrollTrigger);

const techs = stack.flatMap((g) => g.items);

export function Specialty() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-line] > span", {
          yPercent: 100,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });
        gsap.from("[data-fade]", {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: "top 65%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="especialidade"
      className="bg-paper py-[clamp(96px,12vw,160px)] text-graphite"
    >
      <Container>
        <div data-fade className="flex flex-wrap items-center justify-between gap-4">
          <Eyebrow>{specialty.eyebrow}</Eyebrow>
          <MonoLabel className="text-slate">{specialty.areas}</MonoLabel>
        </div>

        <h2 className="mt-10 max-w-[18ch] font-display text-section-md leading-[1.1] font-medium tracking-[-0.02em] md:max-w-[22ch]">
          <span data-line className="block overflow-hidden pb-[0.08em]">
            <span className="block">{specialty.title}</span>
          </span>
        </h2>

        <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-start">
          <div
            data-fade
            className="h-[200px] w-[160px] shrink-0 overflow-hidden rounded-[20px] bg-[image:var(--hero-bg)]"
          >
            <Picture
              picture={retrato}
              alt={specialty.photoAlt}
              sizes="160px"
              className="size-full object-cover object-top"
            />
          </div>
          <p data-fade className="max-w-[52ch] text-[15px] leading-[1.6] text-slate">
            {specialty.text}
          </p>
        </div>

        <ul data-fade className="mt-12 flex flex-wrap gap-3" aria-label="Tecnologias">
          {techs.map((t) => (
            <li key={t.name}>
              <TechPill tech={t} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
