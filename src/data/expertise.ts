export type ExpertiseCategory = {
  number: string;
  title: string;
  description: string;
  technologies: string[];
};

export const expertise: ExpertiseCategory[] = [
  {
    number: "01",
    title: "Frontend",
    description:
      "Building scalable interfaces with modern React architecture and a strong focus on maintainability.",
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Vite",
      "React Hook Form",
      "ZOD",
      "bootstrap",
      "Tailwind.css",
      "Framer Motion",
      "React Highcharts",
      "Floating UI",
    ],
  },

  {
    number: "02",
    title: "State & Data",
    description:
      "Managing server state, client state and asynchronous data flows with predictable patterns.",
    technologies: ["TanStack Query", "Zustand", "Redux Toolkit", "Context API"],
  },

  {
    number: "03",
    title: "Backend & APIs",
    description:
      "Building and integrating APIs while understanding the systems that power the frontend.",
    technologies: ["Node.js", "Express", "Strapi", "REST APIs"],
  },

  {
    number: "04",
    title: "Data & Infrastructure",
    description:
      "Working with structured data, relational databases and production deployments.",
    technologies: ["PostgreSQL", "Neon", "Docker", "Vercel"],
  },

  {
    number: "05",
    title: "Mobile",
    description:
      "Extending frontend expertise into mobile experiences using the React Native ecosystem.",
    technologies: ["React Native", "Expo", "Expo Router","Native Wind"],
  },
];
