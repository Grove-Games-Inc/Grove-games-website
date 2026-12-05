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
  tagline: string;
  summary: string;
  status: GameStatus;
  accent: HeritageAccent;
  artwork?: string;
  artworkAlt?: string;
}

/**
 * Local typed game catalogue.
 * Grove Games is an emerging independent studio; entries will be populated
 * in Phase 4 with accurately labelled studio concepts (no fabricated releases).
 */
export const gamesCatalogue: readonly GameEntry[] = [];
