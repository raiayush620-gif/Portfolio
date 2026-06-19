export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
  metrics?: { label: string; value: string }[];
  category: 'analytics' | 'web' | 'mobile';
  featured: boolean;
}

export interface Skill {
  name: string;
  level: number; // 0-100 for progress bar representation
  category: 'programming' | 'frontend' | 'backend' | 'database' | 'tools' | 'soft';
}

export interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description: string[];
  achievements?: string[];
  type: 'education' | 'experience';
}

export interface Certificate {
  name: string;
  organization: string;
  date: string;
  credentialUrl?: string;
  badgeColor: string;
}

export interface Achievement {
  label: string;
  value: number;
  suffix: string;
  icon: string;
  description: string;
}
