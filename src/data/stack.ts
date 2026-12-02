import {
  siCss,
  siDocker,
  siFastapi,
  siFastify,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

export type Tech = { name: string; icon?: SimpleIcon };
export type StackGroup = { title: string; items: Tech[] };

export const stack: StackGroup[] = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", icon: siHtml5 },
      { name: "CSS3", icon: siCss },
      { name: "JavaScript", icon: siJavascript },
      { name: "TypeScript", icon: siTypescript },
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Fastify", icon: siFastify },
      { name: "Python", icon: siPython },
      { name: "FastAPI", icon: siFastapi },
      { name: "REST APIs" },
    ],
  },
  {
    title: "Banco de dados e ferramentas",
    items: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Prisma", icon: siPrisma },
      { name: "Git", icon: siGit },
      { name: "GitHub", icon: siGithub },
      { name: "Docker", icon: siDocker },
    ],
  },
  {
    title: "Inteligência Artificial",
    items: [
      { name: "LLMs" },
      { name: "Gemini API", icon: siGooglegemini },
      { name: "RAG" },
      { name: "Prompt Engineering" },
      { name: "Tool Calling" },
    ],
  },
];

/** Selos exibidos no hero. */
export const heroBadges: Tech[] = [
  { name: "TypeScript", icon: siTypescript },
  { name: "React", icon: siReact },
  { name: "Next.js", icon: siNextdotjs },
  { name: "Node.js", icon: siNodedotjs },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "Python", icon: siPython },
];
