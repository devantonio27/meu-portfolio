import { fitia } from "./fitia";
import { bewear } from "./bewear";
import type { Project } from "./types";

export type { Project };
export const projects: Project[] = [fitia, bewear];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
