export type ProjectItem = {
  id: string;
  name: string;
  /** The role it was built under; matches `company` in experience.json. */
  company?: string;
  url: string | null;
  description: string;
  /** Buyer, when the product was later acquired. */
  acquiredBy?: string;
  industry?: string;
  logo: string;
  source: string | null;
  caseStudies?: { label: string; url: string }[];
  featured?: boolean;
  category: "work" | "open-source" | "charity";
  tech?: string[];
};
