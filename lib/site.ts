export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Grove Games",
  tagline: "Worlds grow from roots.",
  headline: "Worlds Growing from the Ground.",
  description:
    "Grove Games is an independent Indian game studio crafting inventive, playful, and deeply human games rooted in everyday life and boundless imagination.",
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
