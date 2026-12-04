import experience from "@/data/experience.json";

export type Experience = {
  company: string;
  website: string;
  position: string;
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
