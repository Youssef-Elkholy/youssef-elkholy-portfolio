export type ProjectCategory =
  | "All"
  | "React"
  | "Next"
  | "React Native & Expo"
  | "Node & Postgre SQL";

export type Project = {
  id: number;
  title: string;
  description: string;
  category: ProjectCategory;
  featured: boolean;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
};
