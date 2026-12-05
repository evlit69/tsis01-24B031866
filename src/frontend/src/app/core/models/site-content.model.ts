export type LanguageCode = 'kk' | 'en' | 'ru';

export type PageKey = 'about' | 'education' | 'experience' | 'plans';

export interface SiteContent {
  ui: {
    siteTitle: string;
    pageTitles: Record<PageKey, string>;
    navigation: Record<PageKey, string>;
    navigationLabel: string;
    languageSwitcherLabel: string;
    languageNames: Record<LanguageCode, string>;
    switchLanguage: Record<LanguageCode, string>;
    loading: string;
    error: string;
    retry: string;
    privacy: string;
    contact: string;
    openLink: string;
  };
  pages: {
    about: {
      image: ImageContent;
      intro: { heading: string; body: string, interests: InterestsContent; };
      contact: { heading: string; links: LinkContent[] };
    };
    education: {
      image: ImageContent;
      education: { heading: string; description: string; entries: EducationEntry[] };
      subjects: { heading: string; introduction: string; entries: TextEntry[] };
    };
    experience: {
      image: ImageContent;
      projects: { heading: string; introduction: string; entries: ProjectEntry[] };
      activities: { heading: string; entries: TextEntry[] };
    };
    plans: {
      image: ImageContent;
      heading: string;
      entries: TextEntry[];
    };
  };
  privacy: { heading: string; body: string };
}

export type UiFallbackMessages = Pick<
  SiteContent['ui'],
  'navigation' | 'navigationLabel' | 'languageSwitcherLabel' | 'switchLanguage' | 'loading' | 'error' | 'retry'
>;

export interface ImageContent {
  src: string;
  alt: string;
}

export interface LinkContent {
  label: string;
  href: string;
  icon: ImageContent
}

export interface EducationEntry {
  title: string;
  organization: string;
  start: string;
  end: string;
  description: string;
}

export interface TextEntry {
  title: string;
  description: string;
}

export interface InterestEntry {
  title: string;
  image: ImageContent;
  description: string;
}

export interface InterestsContent {
  heading: string;
  entries: InterestEntry[];
}

export interface ProjectEntry extends TextEntry {
  image: ImageContent;
  links: LinkContent[];
}
