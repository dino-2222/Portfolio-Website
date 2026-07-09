export type Project = {
  id: string;
  title: string;
  status: "shipped" | "in-development";
  summary: string;
  description: string;
  image: string; // placeholder path
  gallery: string[]; // placeholder paths
  tech: string[];
  features: string[];
  github?: string;
  demo?: string;
  video?: string;
};

export const projects: Project[] = [
  {
    id: "endless-cube-runner",
    title: "Endless Cube Runner",
    status: "shipped",
    summary:
      "An endless runner built around procedural obstacle generation, object pooling, and tight input response.",
    description:
      "A performance-focused endless runner prototype exploring procedural level generation, difficulty scaling, and responsive controller/keyboard input. Built entirely solo to practice clean gameplay architecture using ScriptableObjects for tunable difficulty curves.",
    image: "/images/placeholder-project-1.svg",
    gallery: [
      "/images/placeholder-gallery-1.svg",
      "/images/placeholder-gallery-2.svg",
      "/images/placeholder-gallery-3.svg",
    ],
    tech: ["Unity", "C#", "Addressables", "Object Pooling", "Input System"],
    features: [
      "Procedural obstacle & chunk generation with seeded randomness",
      "Object pooling for zero-allocation runtime spawning",
      "ScriptableObject-driven difficulty curve tuning",
      "Responsive input buffering for jump/slide actions",
    ],
    github: "https://github.com/your-username/endless-cube-runner", // placeholder
    demo: "#" , // placeholder
    video: "/images/videosendless-cube-runner.mp4", // placeholder
  },    
  // {
  //   id: "shadow-prince",
  //   title: "Shadow Prince",
  //   status: "in-development",
  //   summary:
  //     "A 2.5D action-adventure title focused on shadow-based traversal mechanics and stylized combat.",
  //   description:
  //     "Currently in active development. Shadow Prince explores a light/shadow traversal mechanic layered on top of a responsive melee combat system, combining combo-based attacks with dash-cancels and a modular enemy AI framework.",
  //   image: "/images/placeholder-project-2.svg",
  //   gallery: [
  //     "/images/placeholder-gallery-4.svg",
  //     "/images/placeholder-gallery-5.svg",
  //   ],
  //   tech: ["Unity", "C#", "Animation Rigging", "NavMesh", "Cinemachine"],
  //   features: [
  //     "Shadow-phasing traversal mechanic with custom shader-driven visuals",
  //     "Combo-based melee combat with cancel windows",
  //     "Modular enemy AI supporting patrol, chase, and attack states",
  //     "Cinemachine-driven cinematic camera transitions",
  //   ],
  //   github: "https://github.com/your-username/shadow-prince", // placeholder
  //   demo: undefined,
  //   video: "#", // placeholder
  // },
  // {
  //   id: "ai-enemy-system",
  //   title: "AI Enemy System",
  //   status: "shipped",
  //   summary:
  //     "A reusable, data-driven enemy AI framework built around behavior trees and utility scoring.",
  //   description:
  //     "A modular enemy AI toolkit designed for reuse across projects. Combines a lightweight behavior-tree runtime with utility-based decision scoring so designers can author new enemy types without touching code.",
  //   image: "/images/placeholder-project-3.svg",
  //   gallery: [
  //     "/images/placeholder-gallery-6.svg",
  //     "/images/placeholder-gallery-7.svg",
  //   ],
  //   tech: ["Unity", "C#", "NavMesh", "Behavior Trees", "ScriptableObjects"],
  //   features: [
  //     "Custom lightweight behavior-tree runtime",
  //     "Utility-based scoring for context-aware decisions",
  //     "Designer-facing ScriptableObject enemy configuration",
  //     "NavMesh-driven patrol, chase, and flank behaviors",
  //   ],
  //   github: "https://github.com/your-username/ai-enemy-system", // placeholder
  //   demo: "#", // placeholder
  //   video: undefined,
  // },
];
