export type TimelineEntry = {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  type: "education" | "project" | "internship" | "achievement";
};

export const timeline: TimelineEntry[] = [
  {
    id: "btech-start",
    date: "2025",
    title: "B.Tech in Computer Science",
    subtitle: "Graphics & Game Technology · IILM University",
    description:
      "Began specialized coursework in graphics programming and game technology, building a foundation in data structures, algorithms, and C++.",
    type: "education",
  },
  {
    id: "unity-learning",
    date: "2025(SEM 1)",
    title: "Learning Journey: Unity & Gameplay Programming",
    subtitle: "Self-directed learning",
    description:
      "Deep dive into Unity's core systems — physics, animation, NavMesh, and the Input System — while building small gameplay prototypes to reinforce concepts.",
    type: "project",
  },
  {
    id: "ai-enemy-system",
    date: "2026(SEM 2)",
    title: "Built: AI Enemy System",
    subtitle: "Personal project",
    description:
      "Designed and shipped a reusable, data-driven enemy AI framework combining behavior trees with utility-based scoring.",
    type: "project",
  },
  {
    id: "endless-runner",
    date: "2026(MID)",
    title: "Built: Endless Cube Runner",
    subtitle: "Personal project",
    description:
      "Shipped a performance-focused endless runner exploring procedural generation and object pooling.",
    type: "project",
  },
  {
    id: "internship-placeholder",
    date: "2026(SEM 3)",
    title: "Gameplay Programming Internship",
    subtitle: "Studio name — placeholder",
    description:
      "Placeholder entry — replace with internship details once confirmed. Contributed to gameplay systems in a production Unity codebase.",
    type: "internship",
  },
  {
    id: "shadow-prince",
    date: "2026 Complete",
    title: "Building: Shadow Prince",
    subtitle: "Personal project · In development",
    description:
      "Developing a 2.5D action-adventure title with shadow-based traversal mechanics and stylized combo combat.",
    type: "project",
  },
];
