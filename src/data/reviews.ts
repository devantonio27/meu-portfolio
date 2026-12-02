export type Review = { name: string; role: string; company: string; text: string };

/** Só depoimentos reais. Enquanto estiver vazio, a seção fica oculta. */
export const reviews: Review[] = [];
