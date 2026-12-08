const whatsappUrl = "https://wa.me/5582999527183";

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
  email: "antoniodev2709@gmail.com",
  /** WhatsApp (82) 9 9952-7183: botões "Vamos conversar" e "Agendar conversa" */
  whatsappUrl,
  /** "Agendar conversa" (menu e contato): WhatsApp até existir Cal.com/Calendly */
  bookingUrl: whatsappUrl,
  blogUrl: "#",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/antonio-carlos-melo-b542a7281/" },
    { label: "GitHub", href: "https://github.com/devantonio27" },
  ] as { label: string; href: string }[],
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

export const contact = {
  title: "Precisa de um desenvolvedor para o seu projeto?",
  highlight: "Agende uma conversa.",
  cta: "Agendar conversa",
  services: "Sites e aplicações web · APIs · Integrações com IA",
  terms: "[PRAZO MÉDIO] · O código é seu",
};

export const menuItems = [
  { id: "hero", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "experiencia", label: "Experiência" },
  { id: "contato", label: "Contato" },
] as const;
