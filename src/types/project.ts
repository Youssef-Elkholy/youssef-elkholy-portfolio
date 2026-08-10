export type ProjectLayout = "browser" | "dashboard" | "mobile";

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  image: string;
  layout: ProjectLayout;
  href?: string;
  github?: string;
};
