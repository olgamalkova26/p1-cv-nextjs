export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  website: string;
  photoSrc: string;
  bio?: string[];
}

export interface Job {
  id: number;
  icon: string;
  title: string;
  period: string;
  description: string;
  skills: string[];
}

export interface Project {
  id: number;
  title: string;
  img: string;
  tags: string[];
  description: string;
  url: string;
}

export interface Metadata {
  skills: string[];
}

export interface Link {
  label: string;
  url: string;
}

export interface ProfileData {
  personalInfo: PersonalInfo;
  jobs: Job[];
  projects: Project[];
  metadata: Metadata;
  links: Link[];
}
