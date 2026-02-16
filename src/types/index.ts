export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'fullstack' | 'frontend' | 'backend' | 'wordpress' | 'automation';
  image?: string;
  link?: string;
  github?: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'tools' | 'cms';
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface ProfessionalProject {
  id: string;
  title: string;
  company: string;
  period: string;
  type: 'fullstack' | 'frontend' | 'backend' | 'wordpress' | 'automation';
  shortDescription: string;
  fullDescription: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  color: string; // Tailwind color like 'from-blue-600 to-blue-400'
}