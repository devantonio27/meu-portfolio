export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  /** Linha mono laranja do card, ex.: "PLATAFORMA · CLIENTE.COM" */
  category: string;
  description: string;
  services: string;
  client: string;
  year: string;
  platform: string;
  /** Site publicado; sem ele, a página mostra só o link do código */
  url?: string;
  repoUrl?: string;
  tags: string[];
};
