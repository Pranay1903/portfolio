export type ProjectCategory = 'Full-Stack' | 'Frontend & UI' | 'Backend & Systems';

export interface SocialLinks {
  linkedin: string;
  github: string;
  portfolioRepo?: string;
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface PortfolioProfile {
  name: string;
  title: string;
  headline: string;
  summary: string;
  availability: string;
  aboutLead?: string;
  aboutParagraphs: string[];
  aboutFacts?: AboutFact[];
  location: string;
  email: string;
  resumeFileName: string;
  socials: SocialLinks;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  year: string;
  category: ProjectCategory;
  problem: string;
  personalContribution: string;
  implementedFeatures: string[];
  actualStack: string[];
  architectureNotes: string;
  databaseDetails: string;
  challenges: string;
  solutions: string;
  /** Optional single screenshot path (e.g. '/images/boxoffice-buddies.png') */
  imageUrl?: string;
  screenshots?: ProjectScreenshot[];
  illustrationVariant: 'ticketing-grid' | 'academic-portal' | 'architecture-prism';
  liveUrl?: string;
  repoUrl?: string;
  measuredResults?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  isCurrent: boolean;
  responsibilities: string[];
  technologies?: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlightsLabel: string;
  highlights: string[];
}

export type SkillExperienceLevel = 'practical' | 'foundational';

export interface SkillItem {
  id: string;
  name: string;
  level: SkillExperienceLevel;
  context: string;
  projectIds?: string[];
  experienceIds?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

export interface PortfolioData {
  profile: PortfolioProfile;
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skillCategories: SkillCategory[];
}
