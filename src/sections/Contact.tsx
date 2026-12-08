import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { contact, profile } from "~/data/profile";
import { experience } from "~/data/experience";
import { Button } from "~/components/ui/Button";
import { BuiltWithCard } from "~/components/ui/BuiltWithCard";
import { Container } from "~/components/ui/Container";
import { MonoLabel } from "~/components/ui/MonoLabel";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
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
      id="contato"
      className="relative overflow-hidden bg-white pt-[clamp(96px,12vw,160px)] pb-44 text-graphite lg:pb-[clamp(96px,12vw,160px)]"
    >
      {/*
        Elemento gráfico laranja saindo pela borda.
        Abaixo de 1024px a seção vira uma coluna só, então a forma fica menor e presa
        ao canto inferior direito, dentro do espaço reservado pelo pb-44: não toca no texto.
      */}
      <div
        aria-hidden
        className="absolute -right-16 -bottom-28 size-[220px] rotate-12 bg-orange lg:-bottom-24 lg:size-[520px]"
      />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div className="flex flex-col gap-8">
            <h2
              data-fade
              className="font-display text-section-xl leading-[0.95] font-medium tracking-[-0.04em]"
            >
              {contact.title} <span className="text-orange">{contact.highlight}</span>
            </h2>
            <div data-fade className="flex flex-wrap items-center gap-3">
              <Button href={profile.bookingUrl}>{contact.cta}</Button>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--line-light)] px-6 text-sm font-medium"
              >
                {profile.email}
              </a>
            </div>
            <div data-fade className="flex flex-col gap-1 text-slate">
              <MonoLabel>{contact.services}</MonoLabel>
              <MonoLabel>{contact.terms}</MonoLabel>
            </div>
          </div>

          {/* Cards flutuantes levemente rotacionados */}
          <div data-fade className="relative hidden min-h-[420px] lg:block">
            <div className="absolute top-0 left-0 w-[300px] -rotate-3 rounded-[24px] bg-white p-6 shadow-card">
              <h3 className="font-display text-xl font-medium tracking-[-0.02em]">Experiência</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {experience.map((e) => (
                  <li key={e.role} className="text-[13px]">
                    <MonoLabel className="block text-slate">{e.period}</MonoLabel>
                    <span className="font-medium">{e.role}</span>{" "}
                    <span className="text-slate">@{e.company}</span>
                  </li>
                ))}
              </ul>
            </div>
            <BuiltWithCard className="absolute top-32 right-0 w-[360px] rotate-2" />
          </div>
        </div>
      </Container>
    </section>
  );
}
