export const about = {
  title: "Olá, eu sou Antonio",
  lead: "Sou desenvolvedor web em Maceió-AL e crio aplicações completas, do front-end à API, com IA integrada quando ela realmente ajuda o produto.",
  leadMuted: "Do primeiro rascunho ao deploy.",
  columns: [
    "Trabalho com React, Next.js e TypeScript no front-end, e com Node.js, Fastify, Python e FastAPI no back-end. Os dados ficam em PostgreSQL, com Prisma.",
    "Também construo recursos com LLMs, como RAG, tool calling e a API do Gemini, sempre com foco em resolver um problema real.",
  ],
  photoAlt: "Antonio Carlos sentado com um notebook",
  primaryAction: { label: "Ver projetos", href: "#projetos" },
  secondaryAction: { label: "Entrar em contato", href: "#contato" },
};

export type Stat = {
  value: string;
  label: string;
  /** Número a animar (0 → count). Sem `count`, o valor aparece direto. */
  count?: number;
  suffix?: string;
  accent?: boolean;
};

export const stats: Stat[] = [
  { value: "2024", count: 2024, label: "Início na programação" },
  { value: "Full Stack + IA", label: "Áreas de atuação", accent: true },
  { value: "21+", count: 21, suffix: "+", label: "Tecnologias e ferramentas" },
  { value: "2+", count: 2, suffix: "+", label: "Anos de estudo e prática" },
];
