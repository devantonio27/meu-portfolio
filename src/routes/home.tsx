import type { Route } from "./+types/home";
import { profile } from "~/data/profile";
import { About } from "~/sections/About";
import { Hero } from "~/sections/Hero";
import { Specialty } from "~/sections/Specialty";

// eslint-disable-next-line no-empty-pattern
export function meta({}: Route.MetaArgs) {
  const title = `${profile.name} — ${profile.role}`;
  const description = `Portfólio de ${profile.name}, ${profile.role} em ${profile.city}.`;
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "/og/home.png" },
  ];
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Specialty />
    </>
  );
}
