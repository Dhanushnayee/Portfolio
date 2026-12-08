export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'AI & Healthcare' | 'Cloud & IoMT' | 'Full Stack & APIs';
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  features: string[];
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    security: string;
    protocols: string;
  };
  metrics: {
    label: string;
    value: string;
  }[];
  githubUrl: string;
  liveDemoUrl?: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details: string;
  badge: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  duration?: string;
  skillsLearned: string[];
  verifiedDate?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level: number; // 1-100
    tag: string;
  }[];
}
