import experience from "@/data/experience.json";
import portfolio from "@/data/portfolio.json";
import testimonials from "@/data/testimonials.json";
import type { ProjectItem } from "@/types/project";
import type { ITestimonial } from "@/types/testimonial";

export type Experience = {
  company: string;
  website?: string;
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

const projects = portfolio as ProjectItem[];

/** Projects built, and testimonials earned, in one role. */
export function relatedTo(company: string) {
  return {
    projects: projects.filter((project) => project.company === company),
    testimonials: (testimonials as ITestimonial[]).filter(
      (testimonial) => testimonial.company === company,
    ),
  };
}

export function projectName(id?: string): string | undefined {
  return projects.find((project) => project.id === id)?.name;
}

/** Anchor of a role's row on the home page. */
export function roleAnchor(company: string): string {
  return `role-${company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export const industries = Array.from(
  new Set(
    [...roles, ...projects]
      .map((entry) => entry.industry)
      .filter((industry): industry is string => Boolean(industry)),
  ),
);
