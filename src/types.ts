export interface ContactLink {
  label: string;
  href?: string;
}

export interface Header {
  name: string;
  title: string;
  location: string;
  contacts: ContactLink[];
}

export interface Role {
  title: string;
  period: string;
}

export interface BulletGroup {
  label?: string;
  items: string[];
}

export interface Experience {
  company: string;
  context: string;
  location: string;
  roles: Role[];
  groups: BulletGroup[];
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  links: ContactLink[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export interface Language {
  name: string;
  level: string;
}

/** Chrome for the page around the résumé. Never printed. */
export interface Ui {
  download: string;
  downloadHint: string;
  theme: string;
  language: string;
}

export interface CvData {
  /** BCP 47 tag, used for `<html lang>` and for hyphenation. */
  locale: string;
  documentTitle: string;
  ui: Ui;
  header: Header;
  summary: string;
  sections: {
    experience: string;
    projects: string;
    skills: string;
    education: string;
    languages: string;
  };
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  languages: Language[];
}

export type LocaleKey = 'es' | 'en';
