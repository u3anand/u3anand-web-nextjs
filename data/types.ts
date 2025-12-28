// Type definitions
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  image?: string;
}

export interface DeepDive {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  github?: string;
  youtubeId?: string;
  markdown?: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: "conference" | "journal" | "preprint" | "workshop";
  pdf?: string;
  arxiv?: string;
  abstract?: string;
  image?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  description: string[];
  tags?: string[];
}

export interface PersonalInfo {
  name: string;
  tagline: string;
  bio: string;
  links: {
    github?: string;
    twitter?: string;
    linkedin?: string;
    email?: string;
  };
}

