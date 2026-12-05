export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Grove Games",
  tagline: "Everyday India. Playable Worlds.",
  motto: "Indian at heart. Universal in play.",
  headline: "EVERYDAY INDIA. PLAYABLE WORLDS.",
  description:
    "We turn familiar moments, places and ideas around us into original, deeply playable game experiences.",
  githubOrgUrl: "https://github.com/Grove-Games-Inc",
  locale: "en_IN",
} as const;

export const primaryNavItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Games", href: "/games" },
  { label: "Our World", href: "/our-world" },
  { label: "Studio", href: "/studio" },
  { label: "News", href: "/news" },
] as const;

export const contactCta: NavItem = {
  label: "Get in Touch",
  href: "/contact",
};
