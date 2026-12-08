import { data, Link } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Route } from "./+types/projeto";
import { getProject, projects } from "~/data/projects";
import { Container } from "~/components/ui/Container";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { MonoLabel } from "~/components/ui/MonoLabel";
import { externalProps } from "~/lib/external";

export function loader({ params }: Route.LoaderArgs) {
  const project = getProject(params.slug);
  if (!project) throw data("Projeto não encontrado", { status: 404 });
  const index = projects.findIndex((p) => p.slug === project.slug);
  return { project, index, total: projects.length };
}

export function meta({ loaderData }: Route.MetaArgs) {
  const p = loaderData?.project;
  if (!p) return [{ title: "Projeto não encontrado" }];
  return [
    { title: `${p.name} — Estudo de caso` },
    { name: "description", content: p.subtitle },
    { property: "og:title", content: p.name },
    { property: "og:description", content: p.subtitle },
    { property: "og:image", content: `/og/${p.slug}.png` },
  ];
}

export default function Projeto({ loaderData }: Route.ComponentProps) {
  const { project, index, total } = loaderData;
  const pad = (n: number) => String(n).padStart(2, "0");
  const meta = [
    { label: "Serviços", value: project.services },
    { label: "Cliente", value: project.client },
    { label: "Ano", value: project.year },
    { label: "Plataforma", value: project.platform },
  ];

  return (
    <article className="relative min-h-screen overflow-hidden bg-[image:var(--hero-bg)] pt-40 pb-32">
      {/* Brilho pêssego no canto superior direito */}
      <div
        aria-hidden
        className="absolute -top-40 -right-40 size-[700px] bg-[radial-gradient(circle,rgba(251,96,7,0.45),rgba(248,171,124,0.35)_40%,transparent_70%)]"
      />
      <Container className="relative">
        <Link
          to="/#projetos"
          className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4"
        >
          <ArrowLeft size={16} strokeWidth={2.5} aria-hidden />
          Todos os projetos
        </Link>
        <Eyebrow>
          ({pad(index + 1)}/{pad(total)}) Estudo de caso — {project.platform}
        </Eyebrow>
        <h1 className="mt-6 font-display text-section-xl leading-[0.95] font-medium tracking-[-0.04em]">
          {project.name}
        </h1>
        <p className="mt-6 max-w-[40ch] text-2xl leading-[1.35] text-slate">{project.subtitle}</p>

        <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-[var(--line-light)] pt-8 md:grid-cols-5">
          {meta.map((m) => (
            <div key={m.label} className="flex flex-col gap-2">
              <dt>
                <MonoLabel className="text-slate">{m.label}</MonoLabel>
              </dt>
              <dd className="text-sm font-medium">{m.value}</dd>
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <dt>
              <MonoLabel className="text-slate">Links</MonoLabel>
            </dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
              {[
                { href: project.url, label: "Visitar site" },
                { href: project.repoUrl, label: "Ver código" },
              ]
                .filter((l): l is { href: string; label: string } => Boolean(l.href))
                .map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    {...externalProps(l.href)}
                    className="inline-flex items-center gap-1 underline underline-offset-4"
                  >
                    {l.label} <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden />
                  </a>
                ))}
            </dd>
          </div>
        </dl>
      </Container>
    </article>
  );
}
