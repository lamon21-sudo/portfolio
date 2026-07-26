export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  summary: string;
}

export interface Skill {
  name: string;
  category: 'cloud' | 'ai' | 'security' | 'dev' | 'support' | 'software' | 'soft';
}

export interface SkillCategory {
  title: string;
  category: 'cloud' | 'ai' | 'security' | 'dev' | 'support' | 'software' | 'soft';
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  credentialId: string;
  date?: string;
}

export interface Project {
  id: string;
  title: string;
  role: string;
  technologies: string[];
  description: string;
  responsibilities: string[];
  outcome: string;
  featured?: boolean;
  category?: 'security' | 'fullstack' | 'data' | 'analysis';
  highlight?: string;
  githubUrl?: string;
  screenshots?: { src: string; caption: string }[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  location: string;
  graduationDate: string;
  gpa: string;
  coursework: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
