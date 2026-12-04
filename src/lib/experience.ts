import experience from "@/data/experience.json";
import portfolio from "@/data/portfolio.json";
import type { ProjectItem } from "@/types/project";

export type Experience = {
  company: string;
  website: string;
  position: string;
  industry?: string;
  startDate: string;
  endDate: string | null;
  oneLine: string;
  focus?: string;
  bullets: string[];
  volunteer: boolean;
};

export const roles: Experience[] = experience;

export const currentRole = roles.find(
  (role) => !role.endDate && !role.volunteer,
);

export const industries = Array.from(
  new Set(
    [...roles, ...(portfolio as ProjectItem[])]
      .map((entry) => entry.industry)
      .filter((industry): industry is string => Boolean(industry)),
  ),
);
