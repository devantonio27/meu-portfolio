// Capas dos cards (mockups exportados do Figma, frame "Capa (card do portfólio)", 1760×880).
// Ficam fora dos arquivos de cada projeto porque o react-router.config.ts importa os dados
// dos projetos fora do Vite, onde os imports do vite-imagetools não funcionam.
import fitia from "~/assets/projeto-fitia.webp?w=480;960;1440;1760&format=avif;webp&as=picture";
import bewear from "~/assets/projeto-bewear.webp?w=480;960;1440;1760&format=avif;webp&as=picture";

type Cover = { picture: typeof fitia; alt: string };

export const covers: Record<string, Cover> = {
  fitia: {
    picture: fitia,
    alt: "Três telas do app FitIA em celulares: conversa com o Coach AI, tela inicial com consistência e treino do dia, e evolução com sequência de 15 dias.",
  },
  bewear: {
    picture: bewear,
    alt: "Loja Bewear aberta no navegador e no celular, com o banner “Vida com estilo” na página inicial.",
  },
};
