export interface ITestimonial {
  name: string;
  /** Where we worked together; matches `company` in experience.json. */
  company: string;
  /** Project id in portfolio.json, when the quote is about one project. */
  project?: string;
  designationAtTime: string;
  employerAtTime: string;
  employerSite: string;
  linkedin: string;
  testimonial: string;
  email: string | null;
  personalSite: string | null;
  twitter: string | null;
  image: string;
}
