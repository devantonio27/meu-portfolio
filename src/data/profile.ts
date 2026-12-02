export const profile = {
  name: "Antonio Carlos",
  handle: "antonio.dev",
  role: "Desenvolvedor Web",
  company: "Freelancer",
  since: "2024",
  specialty: "FullStack Web",
  city: "Maceió-AL",
  timezone: "America/Sao_Paulo",
  yearShort: "26",
  bookingUrl: "#", // [Cal.com ou Calendly — DEFINIR]
  email: "[email]",
  blogUrl: "#",
  socials: [] as { label: string; href: string }[],
} as const;

export const navItems = [
  { id: "hero", label: "Oi." },
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "experiencia", label: "Experiência" },
  { id: "contato", label: "Contato" },
] as const;

export const heroContent = {
  intro:
    "Construo aplicações web completas, do front-end à API e ao banco de dados, com integrações de IA quando fazem sentido para o produto.",
  contactLabel: "Entrar em contato",
  projectsLabel: "Ver projetos",
};
