import type { Config } from "@react-router/dev/config";
import { projects } from "./src/data/projects";

export default {
  appDirectory: "src",
  ssr: false,
  prerender: ["/", ...projects.map((p) => `/projetos/${p.slug}`)],
} satisfies Config;
