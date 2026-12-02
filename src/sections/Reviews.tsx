import { reviews } from "~/data/reviews";
import { Container } from "~/components/ui/Container";
import { Eyebrow } from "~/components/ui/Eyebrow";

export function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section id="avaliacoes" className="bg-paper py-[clamp(96px,12vw,160px)] text-graphite">
      <Container>
        <Eyebrow>06 — Avaliações</Eyebrow>
        <h2 className="mt-6 font-display text-section-md leading-[1.1] font-medium tracking-[-0.02em]">
          O que dizem sobre o trabalho
        </h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name} className="rounded-[24px] bg-white p-8 shadow-card">
              <blockquote className="text-[15px] leading-[1.6]">{r.text}</blockquote>
              <p className="mt-6 text-sm font-medium">{r.name}</p>
              <p className="text-[13px] text-slate">
                {r.role}, {r.company}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
