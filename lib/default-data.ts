import type { PortfolioData } from "./types";

export const defaultPortfolioData: PortfolioData = {
  site: {
    name: "Dinesh Gaur",
    role: "Unity Game Programmer",
    roles: [
      "Unity Game Programmer",
      "Gameplay Systems Developer",
      "C++ Developer",
    ],
    availabilityBadge: "Available for internships & full-time roles",
    tagline:
      "I build polished gameplay systems, AI, combat mechanics, and immersive interactive experiences.",
    email: "dinesh22gaur@gmail.com",
    location: "Delhi, India",
    social: {
      github: "https://github.com/dino-2222",
      linkedin:
        "https://www.linkedin.com/in/dinesh-kumar-4424973b4?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      twitter: "",
      itchio: "",
    },
    resumeUrl: "/resume/dinesh-gaur-resume.pdf",
  },
  about: {
    profileImage: "/images/placeholder-profile.svg",
    bio: "I'm a Unity game programmer focused on building gameplay systems that feel responsive, readable, and fun to extend. My background in Computer Science — with a specialization in Graphics & Game Technology — gave me a strong foundation in algorithms and architecture, which I now apply to combat systems, enemy AI, and the tools that let designers iterate quickly. I care about clean, maintainable code as much as I care about how a jump feels in the player's hands.",
    educationTitle: "B.Tech in Computer Science",
    educationSubtitle: "Graphics & Game Technology · IILM University",
    educationDescription:
      "Specialized coursework covering rendering fundamentals, game engine architecture, and applied algorithms — alongside independent Unity projects built outside the classroom.",
    careerTitle: "Career objective",
    careerDescription:
      "To join a gameplay engineering team at a studio that ships polished, systemic games — contributing clean, reusable gameplay code and growing into a specialist in AI and combat systems.",
    focusAreas: [
      "Unity",
      "Gameplay Programming",
      "AI",
      "Optimization",
      "Game Architecture",
    ],
  },
  skills: [
    {
      id: "programming",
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
      id: "game-development",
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
      id: "content-tools",
      title: "Content & Tools",
      description: "Supporting tools for content creation and prototyping.",
      skills: [
        { name: "Blender", level: 65 },
        { name: "Aseprite", level: 70 },
        { name: "Photoshop", level: 68 },
      ],
    },
  ],
  projects: [
    {
      id: "endless-cube-runner",
      title: "Endless Cube Runner",
      status: "shipped",
      category: "Unity · Arcade",
      summary:
        "An endless runner built around procedural obstacle generation, object pooling, and tight input response.",
      description:
        "A performance-focused endless runner prototype exploring procedural level generation, difficulty scaling, and responsive controller/keyboard input. Built entirely solo to practice clean gameplay architecture using ScriptableObjects for tunable difficulty curves.",
      image: "/images/placeholder-project-1.svg",
      gallery: [
        "/images/placeholder-gallery-1.svg",
        "/images/placeholder-gallery-2.svg",
      ],
      tech: ["Unity", "C#", "Addressables", "Object Pooling", "Input System"],
      features: [
        "Procedural obstacle & chunk generation with seeded randomness",
        "Object pooling for zero-allocation runtime spawning",
        "ScriptableObject-driven difficulty curve tuning",
        "Responsive input buffering for jump/slide actions",
      ],
      github: "https://github.com/dino-2222",
      demo: "",
      video: "",
      published: true,
      featured: true,
      order: 1,
    },
    {
      id: "shadow-prince",
      title: "Shadow Prince",
      status: "in-development",
      category: "Unity · 2.5D Action",
      summary:
        "A 2.5D action-adventure title focused on shadow-based traversal mechanics and stylized combat.",
      description:
        "Currently in active development. Shadow Prince explores a light/shadow traversal mechanic layered on top of a responsive melee combat system, combining combo-based attacks with dash-cancels and a modular enemy AI framework.",
      image: "/images/placeholder-project-2.svg",
      gallery: [
        "/images/placeholder-gallery-1.svg",
        "/images/placeholder-gallery-2.svg",
      ],
      tech: ["Unity", "C#", "Animation Rigging", "NavMesh", "Cinemachine"],
      features: [
        "Shadow-phasing traversal mechanic with custom shader-driven visuals",
        "Combo-based melee combat with cancel windows",
        "Modular enemy AI supporting patrol, chase, and attack states",
        "Cinemachine-driven cinematic camera transitions",
      ],
      github: "https://github.com/dino-2222",
      demo: "",
      video: "",
      published: true,
      featured: false,
      order: 2,
    },
    {
      id: "ai-enemy-system",
      title: "AI Enemy System",
      status: "shipped",
      category: "Unity · AI Toolkit",
      summary:
        "A reusable, data-driven enemy AI framework built around behavior trees and utility scoring.",
      description:
        "A modular enemy AI toolkit designed for reuse across projects. Combines a lightweight behavior-tree runtime with utility-based decision scoring so designers can author new enemy types without touching code.",
      image: "/images/placeholder-project-3.svg",
      gallery: [
        "/images/placeholder-gallery-1.svg",
        "/images/placeholder-gallery-2.svg",
      ],
      tech: ["Unity", "C#", "NavMesh", "Behavior Trees", "ScriptableObjects"],
      features: [
        "Custom lightweight behavior-tree runtime",
        "Utility-based scoring for context-aware decisions",
        "Designer-facing ScriptableObject enemy configuration",
        "NavMesh-driven patrol, chase, and flank behaviors",
      ],
      github: "https://github.com/dino-2222",
      demo: "",
      video: "",
      published: true,
      featured: false,
      order: 3,
    },
  ],
  systems: [
    {
      id: "inventory-system",
      title: "Inventory System",
      tagline: "Slot-based inventory with stacking and drag-and-drop UI.",
      details:
        "A ScriptableObject-driven inventory framework supporting stackable items, weight limits, and a fully event-based UI layer that stays decoupled from gameplay logic.",
      bullets: [
        "ScriptableObject item database",
        "Stacking, weight limits, and sorting",
        "Event-driven UI refresh (no polling)",
        "Save/load compatible data layer",
      ],
    },
    {
      id: "dialogue-system",
      title: "Dialogue System",
      tagline: "Branching dialogue trees with condition-gated choices.",
      details:
        "A node-based dialogue runtime that supports branching conversations, condition-gated choices, and localization keys out of the box.",
      bullets: [
        "Branching node graph with conditions",
        "Localization-key-first design",
        "Runtime speaker & portrait binding",
        "Editor tooling for writers",
      ],
    },
    {
      id: "quest-system",
      title: "Quest System",
      tagline: "Multi-stage quests with objective tracking and rewards.",
      details:
        "A quest framework supporting multi-stage objectives, dynamic quest-log UI updates, and reward hooks that integrate with the inventory and progression systems.",
      bullets: [
        "Multi-stage objective tracking",
        "Dynamic quest log UI",
        "Reward hooks into inventory/XP",
        "Data-driven quest authoring",
      ],
    },
    {
      id: "save-system",
      title: "Save System",
      tagline: "JSON-based save/load with versioned migrations.",
      details:
        "A robust save/load pipeline using JSON serialization with a versioning scheme so save files remain compatible across builds.",
      bullets: [
        "JSON serialization pipeline",
        "Versioned save migrations",
        "Multiple save slots",
        "Corruption-safe write pattern",
      ],
    },
    {
      id: "combat-system",
      title: "Combat System",
      tagline: "Combo-driven melee combat with cancel windows.",
      details:
        "A responsive melee combat system with combo chains, cancel windows, hit-stop feedback, and animation-event-driven hit detection.",
      bullets: [
        "Combo chains with cancel windows",
        "Animation-event hit detection",
        "Hit-stop & camera-shake feedback",
        "Input buffering for responsiveness",
      ],
    },
    {
      id: "enemy-ai",
      title: "Enemy AI",
      tagline: "State-machine-driven patrol, chase, and attack behaviors.",
      details:
        "A finite-state-machine-based enemy AI covering patrol, alert, chase, and attack behaviors with NavMesh-driven pathing.",
      bullets: [
        "Finite state machine architecture",
        "NavMesh-based pathing",
        "Sight & hearing perception model",
        "Designer-tunable aggression profiles",
      ],
    },
    {
      id: "boss-ai",
      title: "Boss AI",
      tagline: "Multi-phase boss encounters with scripted attack patterns.",
      details:
        "A phase-based boss encounter framework supporting scripted attack patterns, telegraphed windups, and phase transitions triggered by health thresholds.",
      bullets: [
        "Multi-phase health-threshold transitions",
        "Telegraphed attack windups",
        "Pattern-based attack sequencing",
        "Arena-aware positioning logic",
      ],
    },
    {
      id: "input-manager",
      title: "Input Manager",
      tagline: "Unified input layer across keyboard, mouse, and gamepad.",
      details:
        "A unified input abstraction built on Unity's Input System, supporting rebindable controls and seamless keyboard/gamepad switching.",
      bullets: [
        "Rebindable action maps",
        "Seamless device switching",
        "Buffered input for combos/jumps",
        "Context-sensitive input maps (UI vs gameplay)",
      ],
    },
    {
      id: "pooling-system",
      title: "Pooling System",
      tagline: "Generic object pooling for zero-allocation spawning.",
      details:
        "A generic, reusable object-pooling system used across projectiles, VFX, and enemies to eliminate runtime garbage collection spikes.",
      bullets: [
        "Generic pool<T> implementation",
        "Auto-expanding pools with caps",
        "Pool warm-up on scene load",
        "Used across VFX, projectiles, enemies",
      ],
    },
    {
      id: "audio-manager",
      title: "Audio Manager",
      tagline: "Centralized SFX/music manager with mixer control.",
      details:
        "A centralized audio manager built on Unity's AudioMixer, handling SFX pooling, music crossfades, and runtime volume control.",
      bullets: [
        "AudioMixer-driven volume groups",
        "Pooled SFX playback",
        "Music crossfading between states",
        "Runtime-adjustable settings",
      ],
    },
  ],
  experience: [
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
      date: "2025 (SEM 1)",
      title: "Learning Journey: Unity & Gameplay Programming",
      subtitle: "Self-directed learning",
      description:
        "Deep dive into Unity's core systems — physics, animation, NavMesh, and the Input System — while building small gameplay prototypes to reinforce concepts.",
      type: "project",
    },
    {
      id: "ai-enemy-system-exp",
      date: "2026 (SEM 2)",
      title: "Built: AI Enemy System",
      subtitle: "Personal project",
      description:
        "Designed and shipped a reusable, data-driven enemy AI framework combining behavior trees with utility-based scoring.",
      type: "project",
    },
    {
      id: "endless-runner-exp",
      date: "2026 (MID)",
      title: "Built: Endless Cube Runner",
      subtitle: "Personal project",
      description:
        "Shipped a performance-focused endless runner exploring procedural generation and object pooling.",
      type: "project",
    },
    {
      id: "shadow-prince-exp",
      date: "2026",
      title: "Building: Shadow Prince",
      subtitle: "Personal project · In development",
      description:
        "Developing a 2.5D action-adventure title with shadow-based traversal mechanics and stylized combo combat.",
      type: "project",
    },
  ],
  messages: [],
};
