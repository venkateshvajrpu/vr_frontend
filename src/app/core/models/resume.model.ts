export interface Contact {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
}

export interface Experience {
  company: string;
  title: string;
  start_date: string;
  end_date?: string;
  current?: boolean;
  achievements: string[];
}

export interface Education {
  degree: string;
  school: string;
  graduation_year: string;
  gpa?: string;
  relevant_coursework?: string[];
}

export interface Project {
  name: string;
  description: string;
  technologies?: string[];
  url?: string;
}

export interface Skills {
  technical: string[];
  tools: string[];
  languages: string[];
  soft?: string[];
}

export interface StructuredData {
  contact: Contact;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  certifications: string[];
  projects: Project[];
}

export interface GeneratedSections {
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  projects: Project[];
  certifications: string[];
}

export interface AtsScore {
  score: number;
  feedback: string;
}

export interface ResumeSession {
  session_id: string;
  structured_data: StructuredData;
  generated_sections?: GeneratedSections;
  ats_score?: AtsScore;
}

export interface InterviewMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
}
