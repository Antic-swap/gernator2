export interface SocialLink {
  platform: "github" | "twitter" | "linkedin" | "website" | "farcaster";
  url: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  tags: string[];
}

export interface PortfolioData {
  // Profile
  name: string;
  title: string;
  bio: string;
  avatarUrl: string;
  // Skills
  skills: string[];
  // Projects
  projects: Project[];
  // Social links
  socials: SocialLink[];
  // Theme
  accentColor: string;
}

export type BuildStep = "profile" | "skills" | "projects" | "socials";

export const BUILD_STEPS: BuildStep[] = ["profile", "skills", "projects", "socials"];

export const STEP_LABELS: Record<BuildStep, string> = {
  profile: "Profile",
  skills: "Skills",
  projects: "Projects",
  socials: "Socials",
};

export const STEP_EMOJIS: Record<BuildStep, string> = {
  profile: "👤",
  skills: "⚡",
  projects: "🚀",
  socials: "🔗",
};

export const DEFAULT_PORTFOLIO: PortfolioData = {
  name: "",
  title: "",
  bio: "",
  avatarUrl: "",
  skills: [],
  projects: [],
  socials: [],
  accentColor: "#7c3aed",
};

export const ACCENT_COLORS = [
  { label: "Purple", value: "#7c3aed" },
  { label: "Blue", value: "#2563eb" },
  { label: "Emerald", value: "#059669" },
  { label: "Rose", value: "#e11d48" },
  { label: "Amber", value: "#d97706" },
  { label: "Cyan", value: "#0891b2" },
];
