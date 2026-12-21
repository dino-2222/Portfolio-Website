export type ProjectStatus = "shipped" | "in-development" | "prototype";

export type Project = {
  id: string;
  title: string;
  status: ProjectStatus;
  category?: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  tech: string[];
  features: string[];
  github?: string;
  demo?: string;
  video?: string;
  published: boolean;
  featured?: boolean;
  order: number;
};

export type SkillItem = {
  name: string;
  level: number;
};

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
};

export type SystemEntry = {
  id: string;
  title: string;
  tagline: string;
  details: string;
  bullets: string[];
};

export type TimelineType = "education" | "project" | "internship" | "achievement";

export type TimelineEntry = {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  type: TimelineType;
};

export type SiteConfig = {
  name: string;
  role: string;
  roles: string[];
  availabilityBadge: string;
  tagline: string;
  email: string;
  location: string;
  social: {
    github: string;
    linkedin: string;
    twitter: string;
    itchio?: string;
  };
  resumeUrl: string;
};

export type AboutConfig = {
  profileImage: string;
  bio: string;
  educationTitle: string;
  educationSubtitle: string;
  educationDescription: string;
  careerTitle: string;
  careerDescription: string;
  focusAreas: string[];
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
};

export type PortfolioData = {
  site: SiteConfig;
  about: AboutConfig;
  skills: SkillCategory[];
  projects: Project[];
  systems: SystemEntry[];
  experience: TimelineEntry[];
  messages: ContactMessage[];
};
