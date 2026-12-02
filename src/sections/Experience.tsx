import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { experience, experienceTitle } from "~/data/experience";
import { Container } from "~/components/ui/Container";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { MonoLabel } from "~/components/ui/MonoLabel";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const root = useRef<HTMLElement>(null);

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
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="experiencia"
      className="bg-paper py-[clamp(96px,12vw,160px)] text-graphite"
    >
      <Container>
        <div data-fade className="rounded-[28px] bg-white p-6 shadow-card md:p-12">
          <Eyebrow>04 — Experiência</Eyebrow>
          <h2 className="mt-6 font-display text-section-md leading-[1.1] font-medium tracking-[-0.02em]">
            {experienceTitle}
          </h2>

          <ul className="mt-10 border-t border-[var(--line-light)]">
            {experience.map((e) => (
              <li
                key={`${e.period}-${e.role}`}
                className="grid gap-1 border-b border-[var(--line-light)] px-2 py-5 transition-colors hover:bg-paper md:grid-cols-[200px_1fr_1fr] md:items-center md:gap-6"
              >
                <MonoLabel className="text-slate">{e.period}</MonoLabel>
                <span className="text-[15px] font-medium">{e.role}</span>
                <span className="text-[15px] text-slate">@{e.company}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
