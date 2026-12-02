import { projeto01 } from "./projeto-01";
import { projeto02 } from "./projeto-02";
import type { Project } from "./types";

export type { Project };
export const projects: Project[] = [projeto01, projeto02];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
