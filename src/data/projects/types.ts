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
  url: string;
  tags: string[];
};
