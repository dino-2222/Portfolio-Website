export type SkillCategory = {
  title: string;
  description: string;
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    description: "Core language and computer-science foundations.",
    skills: [
      { name: "C#", level: 92 },
      { name: "C++", level: 82 },
      { name: "OOP", level: 90 },
      { name: "Data Structures", level: 85 },
      { name: "Algorithms", level: 83 },
      { name: "Design Patterns", level: 80 },
    ],
  },
  {
    title: "Game Development",
    description: "Unity engine systems used to ship gameplay features.",
    skills: [
      { name: "Unity", level: 92 },
      { name: "Git", level: 88 },
      { name: "Visual Studio", level: 85 },
      { name: "Physics", level: 80 },
      { name: "Animation", level: 78 },
      { name: "Addressables", level: 75 },
      { name: "Input System", level: 82 },
      { name: "NavMesh", level: 80 },
      { name: "Scriptable Objects", level: 88 },
      { name: "UI Toolkit", level: 76 },
    ],
  },
  {
    title: "Content & Tools",
    description: "Supporting tools for content creation and prototyping.",
    skills: [
      { name: "Blender", level: 65 },
      { name: "Aseprite", level: 70 },
      { name: "Photoshop", level: 68 },
    ],
  },
];
