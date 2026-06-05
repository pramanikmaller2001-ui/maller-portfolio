export interface PersonalInfo {
    name: string;
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    location: string;
    github: string;
    linkedin: string;
    heroDescription: string;
  }
  
  export interface Metric {
    value: string;
    label: string;
  }
  
  export interface SkillCategory {
    title: string;
    skills: string[];
  }
  
  export interface Project {
    title: string;
    category: "Professional" | "Personal";
    description: string;
    technologies: string[];
    impact: string;
    featured: boolean;
  }
  
  export interface Experience {
    title: string;
    period: string;
    company: string;
    highlights: string[];
  }