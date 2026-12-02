import { data } from "react-router";
import type { Route } from "./+types/projeto";
import { getProject } from "~/data/projects";

export function loader({ params }: Route.LoaderArgs) {
  const project = getProject(params.slug);
  if (!project) throw data("Projeto não encontrado", { status: 404 });
  return { project };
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
  const { project } = loaderData;
  return (
    <section className="min-h-screen bg-[image:var(--hero-bg)] px-6 pt-40 md:px-12">
      <h1 className="font-display text-section-xl leading-[0.95] font-medium tracking-[-0.04em]">
        {project.name}
      </h1>
    </section>
  );
}
