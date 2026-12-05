export type GameStatus = "Playable Prototype" | "In Development";

export type HeritageAccent =
  | "forestGreen"
  | "sindoorRed"
  | "marigold"
  | "heritageIvory"
  | "indigo";

export interface GameEntry {
  slug: string;
  title: string;
  subtitle: string;
  genre: string;
  platform: string;
  summary: string;
  status: GameStatus;
  accent: HeritageAccent;
  themes: readonly string[];
  featured?: boolean;
  playUrl?: string;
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
 * Grove Games catalogue — sourced directly from active studio repositories
 * in https://github.com/Grove-Games-Inc.
 */
export const gamesCatalogue: readonly GameEntry[] = [
  {
    slug: "jugaad",
    title: "JUGAAD",
    subtitle: "Make It Work",
    genre: "Physics Contraption Builder",
    platform: "Godot 4",
    summary:
      "A physics-based competitive contraption game inspired by everyday Indian resourcefulness. Build wildly different solutions from 16 modular everyday items — bamboo, bicycle wheels, old fans, buckets, and springs — across 42 handcrafted challenges in miniature Indian worlds.",
    status: "In Development",
    accent: "forestGreen",
    themes: ["Contraption Physics", "42 Challenges", "Miniature Indian Worlds"],
    featured: true,
    artwork: "/images/hero-world.webp",
    artworkAlt:
      "Miniature Indian courtyard and windmill workshop resting on ancient banyan roots",
  },
  {
    slug: "jalebi-wala",
    title: "Jalebi Wala",
    subtitle: "Mela Sweet-Shop Craft",
    genre: "Cooking & Shop Management",
    platform: "Rust · WebAssembly · Mobile",
    summary:
      "A portrait cooking and sweet-shop game inspired by Indian mela stalls. Draw every jalebi freehand in a traditional kadai, fry both sides evenly, dip in sugar syrup, and serve eager customers before their patience runs out.",
    status: "In Development",
    accent: "marigold",
    themes: ["Freehand Drawing", "Mela Stall", "Mobile-First"],
    featured: true,
  },
  {
    slug: "dor",
    title: "DOR",
    subtitle: "Better Together, Worse Together",
    genre: "Rope-Physics Co-op",
    platform: "TypeScript · Web · Mobile",
    summary:
      "A tactile rope-physics adventure built around shared momentum and trust. Tethered together by a single cord, every leap, swing, and misstep ripples between partners.",
    status: "In Development",
    accent: "heritageIvory",
    themes: ["Rope Physics", "Co-op Play", "Shared Momentum"],
    featured: true,
  },
  {
    slug: "chai-rush-blitz",
    title: "Chai Rush Blitz",
    subtitle: "Roadside Kulhad Arcade",
    genre: "Fast-Paced Arcade",
    platform: "Godot 4",
    summary:
      "Step behind a bustling Indian roadside chai stall. Brew, pour, and serve steaming cups to an impatient street crowd in a crisp, high-energy arcade rush.",
    status: "In Development",
    accent: "marigold",
    themes: ["Chai Stall", "Arcade Rush", "Everyday India"],
    featured: true,
  },
  {
    slug: "water-woman",
    title: "Water Woman",
    subtitle: "Balance in Motion",
    genre: "Arcade Balance & Collection",
    platform: "TypeScript · Web",
    summary:
      "Play as a girl balancing a water pot overhead while sliding and gliding through motion to collect water along the way.",
    status: "Playable Prototype",
    accent: "indigo",
    themes: ["Playable on Web", "Sliding Motion", "Balance"],
    featured: true,
    playUrl: "https://waterwoman.vercel.app",
  },
  {
    slug: "rang",
    title: "RANG",
    subtitle: "Every Move Is Art",
    genre: "Artistic Puzzle Duel",
    platform: "Godot 4 · Online Duel",
    summary:
      "A competitive pattern-and-colour game inspired by traditional Indian rangoli — where every strategic move composes vibrant geometry across the courtyard.",
    status: "In Development",
    accent: "sindoorRed",
    themes: ["Rangoli Art", "Strategy Duel", "Courtyard Craft"],
  },
  {
    slug: "band-baaja",
    title: "BAND BAAJA",
    subtitle: "Shaadi Showdown",
    genre: "Rhythm Action",
    platform: "Godot 4",
    summary:
      "A festive rhythm showdown capturing the brass horns, booming dhol beats, and joyous street energy of an Indian wedding baraat.",
    status: "In Development",
    accent: "sindoorRed",
    themes: ["Rhythm Engine", "Baraat Brass", "Festive Energy"],
  },
  {
    slug: "dabba",
    title: "DABBA",
    subtitle: "Deliver the Chaos",
    genre: "Action Logistics",
    platform: "Godot 4",
    summary:
      "Inspired by the precision and hustle of India's iconic tiffin-delivery networks — route, juggle, and deliver steaming lunchboxes through escalating city chaos.",
    status: "In Development",
    accent: "marigold",
    themes: ["Tiffin Delivery", "Fast Logistics", "Localised"],
  },
  {
    slug: "jhula",
    title: "JHULA",
    subtitle: "Never Stop Swinging",
    genre: "Pendulum Arcade",
    platform: "TypeScript · Web · Mobile",
    summary:
      "A portrait pendulum-physics arcade game driven by pure swing momentum and procedural heights — time each release and never lose your rhythm.",
    status: "In Development",
    accent: "indigo",
    themes: ["Pendulum Physics", "Procedural Worlds", "Portrait Play"],
  },
];

export const featuredGames = gamesCatalogue.filter((game) => game.featured);
