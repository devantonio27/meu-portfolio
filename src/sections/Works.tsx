import { useRef } from "react";
import { Link } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "~/data/projects";
import { covers } from "~/data/projects/covers";
import { Container } from "~/components/ui/Container";
import { MonoLabel } from "~/components/ui/MonoLabel";
import { Picture } from "~/components/ui/Picture";

gsap.registerPlugin(ScrollTrigger);

const total = String(projects.length).padStart(2, "0");
const pad = (n: number) => String(n).padStart(2, "0");

export function Works() {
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

        // O card de trás reduz levemente a escala quando o próximo sobe por cima.
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card, {
            scale: 0.94,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top 85%",
              end: "top 15%",
              scrub: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="projetos" className="bg-night py-[clamp(96px,12vw,160px)] text-white">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2
            data-fade
            className="font-display text-section-xl leading-[0.95] font-medium tracking-[-0.04em]"
          >
            Projetos
            <br />
            <span className="text-orange">Selecionados</span>
            <sup className="ml-2 align-super font-mono text-[11px] font-medium tracking-[1px] text-mist">
              {total}
            </sup>
          </h2>
          <p data-fade className="max-w-[34ch] text-[15px] leading-[1.6] text-mist">
            Alguns trabalhos recentes, do desenho da interface à API e ao banco de dados.
          </p>
        </div>

        <ol className="mt-16 flex flex-col gap-6">
          {projects.map((p, i) => (
            <li key={p.slug} className="md:sticky md:top-20" style={{ zIndex: i + 1 }}>
              <article
                data-card
                className="relative origin-top overflow-hidden rounded-[28px] border border-white/12 bg-graphite p-6 md:p-10"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <MonoLabel className="text-mist">
                    {pad(i + 1)} / {total}
                  </MonoLabel>
                  <ul className="flex flex-wrap gap-2">
                    {p.tags.map((t, j) => (
                      <li key={j}>
                        <MonoLabel className="inline-block rounded-full border border-white/12 px-3 py-1 text-mist">
                          {t}
                        </MonoLabel>
                      </li>
                    ))}
                  </ul>
                  <MonoLabel className="ml-auto text-mist">{p.year}</MonoLabel>
                </div>

                {/* Mockup exportado do Figma; o fundo da imagem é Graphite e o brilho laranja já vem nela */}
                {covers[p.slug] ? (
                  <Picture
                    picture={covers[p.slug].picture}
                    alt={covers[p.slug].alt}
                    sizes="(min-width: 1320px) 1144px, calc(100vw - 96px)"
                    className="my-6 h-auto w-full rounded-[20px] md:my-8"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="relative my-8 grid h-[clamp(240px,38vw,460px)] place-items-center rounded-[20px] bg-[image:var(--dark-glow)]"
                  >
                    <MonoLabel className="text-mist">[MOCKUP]</MonoLabel>
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  <MonoLabel className="text-orange">{p.category}</MonoLabel>
                  <h3 className="font-display text-[40px] leading-[1.1] font-medium tracking-[-0.02em]">
                    <Link
                      to={`/projetos/${p.slug}`}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {p.name}
                    </Link>
                  </h3>
                  <p className="max-w-[60ch] text-[15px] leading-[1.6] text-mist">
                    {p.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
