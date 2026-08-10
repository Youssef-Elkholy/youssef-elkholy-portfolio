import type { MethodologyStep } from "@/types/methodology";

export const methodologySteps: MethodologyStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "Start with the problem, the users, and the product goals before thinking about implementation.",
    detail:
      "I break requirements down into clear user flows, edge cases, constraints, and measurable outcomes.",
  },
  {
    number: "02",
    title: "Model",
    description:
      "Define the data, state, APIs, and component boundaries before building the UI.",
    detail:
      "I think about server state, client state, data relationships, loading states, errors, and reusable boundaries.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Turn the model into maintainable interfaces with clear responsibilities.",
    detail:
      "I prefer reusable components, predictable state management, typed data, and simple abstractions that solve real problems.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "Measure, simplify, and improve the experience instead of stopping when the feature simply works.",
    detail:
      "I revisit performance, accessibility, responsive behavior, UX details, and code quality before calling the work finished.",
  },
];
