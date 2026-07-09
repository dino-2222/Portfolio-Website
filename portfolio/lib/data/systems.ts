export type SystemEntry = {
  id: string;
  title: string;
  tagline: string;
  details: string;
  bullets: string[];
};

export const systems: SystemEntry[] = [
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
];
