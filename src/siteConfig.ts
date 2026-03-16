import type {
  SiteConfiguration,
  NavigationLinks,
  SocialLinks,
} from "@/types.ts";

export const SITE: SiteConfiguration = {
  title: "Suri",
  description:
    "Web3 full-stack engineer building DeFi infrastructure, agentic systems, blockchain data tooling, and mechanism-design-heavy products.",
  href: "https://heysuri.xyz",
  author: "Suri",
  fullName: "Suryansh Chauhan",
  email: "heysuri@proton.me",
  locale: "en-IN",
  profession: "Web3 Full-Stack Engineer",
  tagline:
    "DeFi infrastructure, agentic systems, blockchain data tooling, and mechanism-design-heavy products.",
  location: "India",
  keywords: [
    "DeFi infrastructure",
    "agentic systems",
    "blockchain data infrastructure",
    "smart contracts",
    "mechanism design",
    "onchain analytics",
    "full-stack engineering",
  ],
  sameAs: [
    "https://github.com/Suryansh-23",
    "https://x.com/SuriPuri23",
    "https://t.me/suripuri23",
  ],
};

export const NAV_LINKS: NavigationLinks = {
  notes: {
    path: "/writing/",
    label: "Writing",
  },
  projects: {
    path: "/projects/",
    label: "Projects",
  },
  work: {
    path: "/work/",
    label: "Work",
  },
  hello: {
    path: "/hello/",
    label: "Say hello",
  },
  resume: {
    path: "/Suri_Resume.pdf",
    label: "Resume",
  },
  sidequests: {
    path: "/side-quests/",
    label: "Side quests",
  },
};

export const SOCIAL_LINKS: SocialLinks = {
  email: {
    label: "Email",
    href: "mailto:heysuri@proton.me",
  },
  telegram: {
    label: "Telegram",
    href: "https://t.me/suripuri23",
  },
  twitter: {
    label: "Twitter/X",
    href: "https://x.com/SuriPuri23",
  },
};
