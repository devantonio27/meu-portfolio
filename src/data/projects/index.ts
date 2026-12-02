import { projeto01 } from "./projeto-01";
import type { Project } from "./types";

export type { Project };
export const projects: Project[] = [projeto01];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
