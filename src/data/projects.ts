import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "ecommerce",
    number: "01",
    title: "Modern E-Commerce Platform",
    category: "Web Application",
    description:
      "A modern e-commerce experience focused on performance, scalable architecture and seamless user interactions.",
    technologies: [
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Node.js",
      "PostgreSQL",
    ],
    features: [
      "Authentication",
      "Product catalog",
      "Search & filtering",
      "Cart & wishlist",
      "Checkout",
    ],
    image: "/projects/ecommerce.webp",
    layout: "browser",
    href: "#",
    github: "#",
  },

  {
    id: "enterprise-dashboard",
    number: "02",
    title: "Enterprise Management Platform",
    category: "Dashboard",
    description:
      "A data-driven management platform with analytics, advanced tables and multilingual interfaces.",
    technologies: ["React", "TypeScript", "TanStack Query", "React Hook Form"],
    features: [
      "Analytics",
      "Advanced tables",
      "Filtering",
      "Arabic / English",
      "RTL support",
    ],
    image: "/projects/dashboard.webp",
    layout: "dashboard",
    href: "#",
    github: "#",
  },

  {
    id: "mobile-commerce",
    number: "03",
    title: "Mobile Commerce Experience",
    category: "React Native",
    description:
      "A mobile commerce application focused on smooth navigation, API integration and responsive mobile interactions.",
    technologies: [
      "React Native",
      "Expo",
      "Expo Router",
      "Zustand",
      "TanStack Query",
    ],
    features: [
      "Authentication",
      "Product browsing",
      "Cart",
      "API integration",
      "Dark mode",
    ],
    image: "/projects/mobile.webp",
    layout: "mobile",
    href: "#",
    github: "#",
  },
];
