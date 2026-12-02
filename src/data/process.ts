import { Code, Compass, LayoutTemplate, Rocket, type LucideIcon } from "lucide-react";

export type Step = { title: string; text: string; icon: LucideIcon };

export const processTitle = "Como eu trabalho";

export const steps: Step[] = [
  {
    title: "Direção",
    text: "Entendo o problema, os objetivos e o que precisa existir na primeira versão.",
    icon: Compass,
  },
  {
    title: "Interface",
    text: "Desenho as telas e os fluxos com foco em clareza e acessibilidade.",
    icon: LayoutTemplate,
  },
  {
    title: "Desenvolvimento",
    text: "Construo o front-end, a API e o banco de dados, com código limpo e testável.",
    icon: Code,
  },
  {
    title: "Entrega",
    text: "Publico, documento e deixo tudo pronto para evoluir. O código é seu.",
    icon: Rocket,
  },
];
