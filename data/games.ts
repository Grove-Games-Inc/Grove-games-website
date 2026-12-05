export type GameStatus = "Concept Exploration" | "In Early Development";

export type HeritageAccent =
  | "forestGreen"
  | "sindoorRed"
  | "marigold"
  | "heritageIvory"
  | "indigo";

export interface GameEntry {
  slug: string;
  title: string;
  workingTitleNote: string;
  tagline: string;
  summary: string;
  status: GameStatus;
  accent: HeritageAccent;
  themes: readonly string[];
  artwork?: string;
  artworkAlt?: string;
}

export const heritageAccentStyles: Record<
  HeritageAccent,
  { border: string; badge: string; dot: string }
> = {
  forestGreen: {
    border: "border-forest-green/60",
    badge: "text-heritage-ivory border-forest-green/80 bg-forest-green/25",
    dot: "bg-forest-green",
  },
  sindoorRed: {
    border: "border-sindoor-red/55",
    badge: "text-heritage-ivory border-sindoor-red/75 bg-sindoor-red/20",
    dot: "bg-sindoor-red",
  },
  marigold: {
    border: "border-marigold/55",
    badge: "text-heritage-ivory border-marigold/70 bg-marigold/15",
    dot: "bg-marigold",
  },
  heritageIvory: {
    border: "border-heritage-ivory/35",
    badge: "text-heritage-ivory border-heritage-ivory/45 bg-heritage-ivory/10",
    dot: "bg-heritage-ivory",
  },
  indigo: {
    border: "border-indigo/80",
    badge: "text-heritage-ivory border-indigo bg-indigo/40",
    dot: "bg-indigo",
  },
};

/**
 * Local typed studio concept explorations.
 * Grove Games is an emerging independent studio; entries below are early
 * unconfirmed concepts and prototypes rather than released titles.
 */
export const gamesCatalogue: readonly GameEntry[] = [
  {
    slug: "courtyard-chronicles",
    title: "Project Courtyard",
    workingTitleNote: "Unconfirmed working concept",
    tagline: "Everyday neighbourhood wonder woven into tactile play.",
    summary:
      "An early exploration inspired by Indian rooftops, monsoon alleys, gully cricket afternoons, and shared chai-stall stories — designed around curiosity, warmth, and playful discovery.",
    status: "In Early Development",
    accent: "marigold",
    themes: ["Everyday India", "Tactile Exploration", "Playful Storytelling"],
    artwork: "/images/hero-world.webp",
    artworkAlt:
      "Concept diorama of a floating Indian courtyard world resting on ancient banyan roots",
  },
  {
    slug: "roots-of-the-grove",
    title: "Project Canopy",
    workingTitleNote: "Unconfirmed working concept",
    tagline: "Living ecosystems shaped by patience, craft, and seasons.",
    summary:
      "A quiet world-building concept examining how miniature communities grow around ancient trees, monsoon rhythms, and handmade contraptions.",
    status: "Concept Exploration",
    accent: "forestGreen",
    themes: ["Living Worlds", "Nature & Craft", "Atmospheric Play"],
  },
  {
    slug: "monsoon-folklore",
    title: "Project Katha",
    workingTitleNote: "Unconfirmed working concept",
    tagline: "Oral folklore reimagined as an intimate interactive journey.",
    summary:
      "An atmospheric narrative study drawing from regional architecture, music, and twilight storytelling traditions without relying on spectacle over heart.",
    status: "Concept Exploration",
    accent: "sindoorRed",
    themes: ["Cultural Heritage", "Intimate Narrative", "Original IP"],
  },
];
