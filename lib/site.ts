export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Grove Games",
  tagline: "Worlds grow from roots.",
  motto: "Indian at heart. Universal in play.",
  headline: "Worlds Growing from the Ground.",
  description:
    "Grove Games is an independent Indian game studio creating immersive worlds inspired by the culture, stories, landscapes, and everyday experiences of India. Indian at heart. Universal in play.",
  githubOrgUrl: "https://github.com/Grove-Games-Inc",
  locale: "en_IN",
} as const;

export const primaryNavItems: readonly NavItem[] = [
  { label: "GAMES", href: "/games" },
  { label: "OUR WORLD", href: "/#our-world" },
  { label: "STUDIO", href: "/about" },
  { label: "CAREERS", href: "/careers" },
  { label: "NEWS", href: "/news" },
] as const;

export const contactCta: NavItem = {
  label: "GET IN TOUCH",
  href: "/contact",
};
