export type SiteConfiguration = {
  title: string;
  description: string;
  href: string;
  author: string;
  fullName: string;
  email: string;
  locale: string;
  profession: string;
  tagline: string;
  location: string;
  keywords: string[];
  sameAs: string[];
};

export type NavigationLinks = {
  [key: string]: NavigationLink;
};

export type NavigationLink = {
  label: string;
  path: string;
};

export type SocialLinks = {
  [key: string]: SocialLink;
};

export type SocialLink = {
  label: string;
  href: string;
};
