// Project matrix filter categories
export type Category = 'research' | 'industrial' | 'edge';

// System pipeline stages: 01 SIM & DATA -> 02 TRAIN & OPT. -> 03 EDGE & PROD
export type Stage = 'sim' | 'train' | 'prod';

export interface Kpi {
  value: string;
  label: string;
}

export interface LinkRef {
  label: string;
  url: string;
}

export interface BenchmarkTable {
  caption: string;
  columns: string[];
  rows: string[][];
  // Index of the row to highlight as the best result, if there is a comparison
  optimalRow?: number;
}

export interface CaseStudy {
  problem: string[];
  // Block flow for the architecture diagram, left to right (top to bottom on mobile)
  architecture: { title: string; detail: string }[];
  benchmarks: BenchmarkTable[];
  spec: { key: string; value: string }[];
}

export interface ResearchProject {
  id: string;
  title: string;
  domain: string;
  // Where the work was done (employer, university) or "Personal project"
  context: string;
  categories: Category[];
  stages: Stage[];
  abstract: string;
  kpis: Kpi[];
  stack: string;
  links: { code?: LinkRef; live?: LinkRef; preprint?: LinkRef };
  bibtexKey?: string;
  caseStudy: CaseStudy;
}

export interface WorkExperience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details?: string[];
  note?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Achievement {
  title: string;
  event: string;
  location: string;
  description: string;
}

export interface Publication {
  key: string;
  authors: string;
  title: string;
  venue: string;
  doi: string;
  url: string;
  bibtex: string;
}

export interface HeroMetric {
  value: string;
  unit: string;
  label: string;
  source: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  headline: string;
  summary: string;
  status: string;
  location: string;
  email: string;
  github: string;
  githubLabel: string;
  linkedin: string;
  linkedinLabel: string;
  cvUrl?: string;
  scholarUrl?: string;
  languages: string[];
}
