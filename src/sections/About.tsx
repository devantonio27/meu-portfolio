import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import sobre from "~/assets/sobre-notebook.webp?w=480;960;1136&format=avif;webp&as=picture";
import { about, stats } from "~/data/about";
import { profile } from "~/data/profile";
import { Button } from "~/components/ui/Button";
import { Container } from "~/components/ui/Container";
import { MonoLabel } from "~/components/ui/MonoLabel";
import { Picture } from "~/components/ui/Picture";
import { cn } from "~/lib/cn";

gsap.registerPlugin(ScrollTrigger);

export function About() {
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

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const state = { v: 0 };
          el.textContent = `0${suffix}`;
          gsap.to(state, {
            v: end,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(state.v)}${suffix}`;
            },
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="sobre" className="bg-night py-[clamp(96px,12vw,160px)] text-white">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          {/* Foto */}
          <div data-fade className="relative overflow-hidden rounded-[20px] border border-white/12">
            <Picture
              picture={sobre}
              alt={about.photoAlt}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full object-cover"
            />
            <MonoLabel className="absolute bottom-4 left-4 rounded-full bg-night px-3 py-1.5 text-white">
              {profile.name}
            </MonoLabel>
            <MonoLabel className="absolute right-4 bottom-4 rounded-full bg-night px-3 py-1.5 text-white">
              {profile.role}
            </MonoLabel>
          </div>

          {/* Texto */}
          <div className="flex flex-col gap-8">
            <h2
              data-fade
              className="font-display text-section-md leading-[1.1] font-medium tracking-[-0.02em]"
            >
              {about.title}
            </h2>
            <p data-fade className="text-[22px] leading-[1.45] text-white">
              {about.lead} <span className="text-mist">{about.leadMuted}</span>
            </p>
            <div data-fade className="grid gap-6 text-sm leading-[1.6] text-mist md:grid-cols-2">
              {about.columns.map((c) => (
                <p key={c}>{c}</p>
              ))}
            </div>
            <div data-fade className="flex flex-wrap items-center gap-x-8 gap-y-2">
              <Button href={about.primaryAction.href} variant="primary-dark">
                {about.primaryAction.label}
              </Button>
              <a
                href={about.secondaryAction.href}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4"
              >
                {about.secondaryAction.label}
                <ArrowRight size={16} strokeWidth={2.5} aria-hidden />
              </a>
            </div>
          </div>
        </div>

        {/* Números */}
        <dl className="mt-[clamp(64px,8vw,112px)] grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-fade
              className={cn(
                "flex flex-col gap-3 border-white/12 py-6 pr-6",
                i % 2 === 1 && "pl-6 max-lg:border-l",
                i > 0 && "lg:border-l lg:pl-8",
                i > 1 && "max-lg:border-t",
              )}
            >
              <dd
                className={cn(
                  "order-1 w-fit border-b-2 border-dotted border-orange pb-2 font-display leading-none font-normal",
                  s.count !== undefined ? "text-number" : "text-[clamp(26px,2.5vw,40px)]",
                  s.accent && "text-orange",
                )}
                data-count={s.count}
                data-suffix={s.suffix}
              >
                {s.value}
              </dd>
              <dt className="order-2 text-xs text-mist">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
