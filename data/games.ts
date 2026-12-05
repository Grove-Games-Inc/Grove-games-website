export type GameStatus = "Playable Prototype" | "In Development" | "Coming Soon";

export type GameCategory = "Action" | "Adventure" | "Casual" | "Multiplayer";

export type WorldRegion =
  | "Streets"
  | "Ghats"
  | "Festivals"
  | "Playgrounds"
  | "Workshop"
  | "Kitchen";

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
  shortTag: string;
  genre: string;
  categories: readonly GameCategory[];
  region: WorldRegion;
  platform: string;
  platforms: readonly string[];
  summary: string;
  description: string;
  status: GameStatus;
  accent: HeritageAccent;
  themes: readonly string[];
  featured?: boolean;
  playUrl?: string;
  artwork: string;
  artworkAlt: string;
  screenshots: readonly { src: string; alt: string }[];
}

export const gameCategories: readonly ("All" | GameCategory)[] = [
  "All",
  "Action",
  "Adventure",
  "Casual",
  "Multiplayer",
] as const;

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

export const gamesCatalogue: readonly GameEntry[] = [
  {
    slug: "water-woman",
    title: "Water Woman",
    subtitle: "Balance in Motion",
    shortTag: "Endless • Mobile",
    genre: "Endless",
    categories: ["Action", "Casual"],
    region: "Ghats",
    platform: "Android • Windows • Web",
    platforms: ["Android", "Windows", "Coming Soon"],
    summary:
      "A fast-paced movement game set in everyday India. Carry a water pot, dodge obstacles, keep the balance and go as far as you can in vibrant Indian locations.",
    description:
      "Play as a young woman balancing a gleaming brass water pot overhead while sliding and gliding through bustling streets, riverside ghats, and sunlit courtyards. Time your leans, gather droplets along the way, and keep your rhythm.",
    status: "Playable Prototype",
    accent: "marigold",
    themes: ["Balance Physics", "Vibrant Streets", "Playable on Web"],
    featured: true,
    playUrl: "https://waterwoman.vercel.app",
    artwork: "/images/games/water-woman.jpg",
    artworkAlt:
      "Young Indian woman in a marigold saree balancing a brass water pot down a sunlit alley",
    screenshots: [
      {
        src: "/images/games/water-woman.jpg",
        alt: "Running through a sunlit narrow Indian street with a brass pot",
      },
      {
        src: "/images/hero-landscape.jpg",
        alt: "Golden hour river ghats and hillside town",
      },
      {
        src: "/images/news-gullyverse.jpg",
        alt: "Colourful painted gully alleyway",
      },
      {
        src: "/images/our-world-map.jpg",
        alt: "Connected Ghats region in the Grove World",
      },
    ],
  },
  {
    slug: "chai-rush",
    title: "ChaiRush",
    subtitle: "Roadside Kulhad Arcade",
    shortTag: "Arcade • Mobile",
    genre: "Arcade",
    categories: ["Action", "Casual"],
    region: "Streets",
    platform: "Android • iOS",
    platforms: ["Android", "iOS", "In Development"],
    summary:
      "Step behind a bustling Indian roadside chai stall. Brew, pour, and serve steaming kulhads to an impatient street crowd in a crisp, high-energy arcade rush.",
    description:
      "Master the art of the perfect cutting chai under pressure. Balance spice ratios, keep the kettle simmering, and serve commuters, college students, and evening regulars before the rush overwhelms your stall.",
    status: "In Development",
    accent: "marigold",
    themes: ["Chai Stall", "Arcade Rush", "Everyday India"],
    featured: true,
    artwork: "/images/games/chairush.jpg",
    artworkAlt:
      "Two steaming terracotta kulhad chai cups on a wooden roadside stall counter",
    screenshots: [
      {
        src: "/images/games/chairush.jpg",
        alt: "Steaming kulhad chai cups at twilight",
      },
      {
        src: "/images/news-gullyverse.jpg",
        alt: "Bustling Indian street corner",
      },
      {
        src: "/images/world-diorama.jpg",
        alt: "Tea stall inside the Grove diorama",
      },
      {
        src: "/images/hero-landscape.jpg",
        alt: "Evening lights along the valley",
      },
    ],
  },
  {
    slug: "dabba",
    title: "Dabba",
    subtitle: "Deliver the Chaos",
    shortTag: "Puzzle • Mobile",
    genre: "Puzzle",
    categories: ["Casual", "Adventure"],
    region: "Streets",
    platform: "Android • iOS",
    platforms: ["Android", "iOS", "In Development"],
    summary:
      "Inspired by the precision and hustle of India's iconic tiffin-delivery networks — route, stack, and deliver steaming lunchboxes through escalating city chaos.",
    description:
      "Pack multi-tier brass dabbas in the right order, plan colour-coded rail and cycle routes, and navigate crowded intersections so every home-cooked meal arrives hot and on time.",
    status: "In Development",
    accent: "forestGreen",
    themes: ["Tiffin Logistics", "Spatial Puzzle", "City Hustle"],
    featured: true,
    artwork: "/images/games/dabba.jpg",
    artworkAlt:
      "Gleaming three-tier brass Indian tiffin dabba on a sunlit kitchen table",
    screenshots: [
      {
        src: "/images/games/dabba.jpg",
        alt: "Three-tier brass tiffin dabba in morning sunbeams",
      },
      {
        src: "/images/news-gullyverse.jpg",
        alt: "Gully delivery route",
      },
      {
        src: "/images/games/chairush.jpg",
        alt: "Morning street breakfast rush",
      },
      {
        src: "/images/our-world-map.jpg",
        alt: "Streets region on the world map",
      },
    ],
  },
  {
    slug: "rangoli-rush",
    title: "Rangoli Rush",
    subtitle: "Every Move Is Art",
    shortTag: "Casual • Mobile",
    genre: "Casual",
    categories: ["Casual"],
    region: "Festivals",
    platform: "Android • iOS",
    platforms: ["Android", "iOS", "In Development"],
    summary:
      "A vibrant pattern-and-colour game inspired by traditional Indian rangoli — where every strategic move composes glowing geometry across the courtyard.",
    description:
      "Connect dots, swirl marigold and turquoise powders, and light earthen diyas in rhythmic puzzle boards inspired by festive Indian courtyards.",
    status: "In Development",
    accent: "sindoorRed",
    themes: ["Rangoli Art", "Pattern Puzzle", "Festive Glow"],
    featured: true,
    artwork: "/images/games/rangoli-rush.jpg",
    artworkAlt:
      "Vibrant glowing lotus rangoli surrounded by earthen diyas on a stone courtyard",
    screenshots: [
      {
        src: "/images/games/rangoli-rush.jpg",
        alt: "Glowing lotus rangoli with diyas",
      },
      {
        src: "/images/world-diorama.jpg",
        alt: "Courtyard rangoli in the Grove world",
      },
      {
        src: "/images/games/baraat.jpg",
        alt: "Festive evening celebration",
      },
      {
        src: "/images/hero-landscape.jpg",
        alt: "Warm lantern-lit dusk",
      },
    ],
  },
  {
    slug: "dor",
    title: "Dor",
    subtitle: "Better Together, Worse Together",
    shortTag: "Multiplayer • PC",
    genre: "Multiplayer",
    categories: ["Multiplayer", "Adventure"],
    region: "Playgrounds",
    platform: "Windows • Mac • Web",
    platforms: ["Windows", "Mac", "In Development"],
    summary:
      "A tactile rope-physics adventure built around shared momentum and trust. Tethered together by a single cord, every leap, swing, and misstep ripples between partners.",
    description:
      "Two friends, one unbreakable thread. Swing across monsoon-drenched rooftops, anchor each other on windy ridges, and solve physics-driven traversal puzzles together.",
    status: "In Development",
    accent: "heritageIvory",
    themes: ["Rope Physics", "Co-op Play", "Shared Momentum"],
    featured: true,
    artwork: "/images/games/dor.jpg",
    artworkAlt:
      "Two friends silhouetted at golden sunset connected by a glowing kite-string rope",
    screenshots: [
      {
        src: "/images/games/dor.jpg",
        alt: "Two friends leaping across a sunset ridge linked by a cord",
      },
      {
        src: "/images/games/jhula.jpg",
        alt: "Banyan swing vista",
      },
      {
        src: "/images/hero-landscape.jpg",
        alt: "Ridge overlooking the valley",
      },
      {
        src: "/images/our-world-map.jpg",
        alt: "Playgrounds region on the world map",
      },
    ],
  },
  {
    slug: "baraat",
    title: "Baraat",
    subtitle: "Shaadi Showdown",
    shortTag: "Rhythm • Mobile",
    genre: "Rhythm",
    categories: ["Action", "Casual"],
    region: "Festivals",
    platform: "Android • iOS",
    platforms: ["Android", "iOS", "In Development"],
    summary:
      "A festive rhythm showdown capturing the brass horns, booming dhol beats, and joyous street energy of an Indian wedding baraat.",
    description:
      "Lead the brass band down lantern-lit streets! Hit syncopated dhol grooves, cue trumpet fanfares, and keep the entire procession dancing in lockstep.",
    status: "In Development",
    accent: "sindoorRed",
    themes: ["Rhythm Engine", "Baraat Brass", "Festive Energy"],
    artwork: "/images/games/baraat.jpg",
    artworkAlt:
      "Indian wedding brass band musician playing trumpet under festive string lights",
    screenshots: [
      {
        src: "/images/games/baraat.jpg",
        alt: "Brass musician under festive lights",
      },
      {
        src: "/images/games/rangoli-rush.jpg",
        alt: "Festive courtyard lights",
      },
      {
        src: "/images/world-diorama.jpg",
        alt: "Wedding mandap stage in the diorama",
      },
      {
        src: "/images/hero-landscape.jpg",
        alt: "Twilight celebration sky",
      },
    ],
  },
  {
    slug: "jhula",
    title: "Jhula",
    subtitle: "Never Stop Swinging",
    shortTag: "Arcade • Mobile",
    genre: "Arcade",
    categories: ["Action", "Casual"],
    region: "Playgrounds",
    platform: "Android • iOS • Web",
    platforms: ["Android", "iOS", "In Development"],
    summary:
      "A pendulum-physics arcade game driven by pure swing momentum and procedural heights — time each release and soar above golden-hour valleys.",
    description:
      "Catch the arc of ancient banyan branches, release at peak velocity, and chain effortless aerial arcs across misty hills and temple spires.",
    status: "In Development",
    accent: "indigo",
    themes: ["Pendulum Physics", "Procedural Heights", "Flow State"],
    artwork: "/images/games/jhula.jpg",
    artworkAlt:
      "Young girl swinging high on a wooden rope swing from a banyan branch over a golden valley",
    screenshots: [
      {
        src: "/images/games/jhula.jpg",
        alt: "Swinging high over a golden-hour Indian valley",
      },
      {
        src: "/images/games/dor.jpg",
        alt: "Hilltop momentum at sunset",
      },
      {
        src: "/images/hero-landscape.jpg",
        alt: "Giant banyan overlooking river ghats",
      },
      {
        src: "/images/our-world-map.jpg",
        alt: "Playgrounds region",
      },
    ],
  },
  {
    slug: "jugaad",
    title: "Jugaad",
    subtitle: "Make It Work",
    shortTag: "Sandbox • PC",
    genre: "Sandbox",
    categories: ["Adventure", "Multiplayer"],
    region: "Streets",
    platform: "Windows • Mac",
    platforms: ["Windows", "Mac", "In Development"],
    summary:
      "A physics-based contraption sandbox inspired by everyday Indian resourcefulness. Build wildly inventive solutions from bamboo, bicycle wheels, fans, and springs.",
    description:
      "Combine 16 modular everyday parts across 42 handcrafted challenges in miniature Indian workshops. If it looks ridiculous and still works, it's pure jugaad.",
    status: "In Development",
    accent: "forestGreen",
    themes: ["Contraption Physics", "42 Challenges", "Workshop Sandbox"],
    featured: true,
    artwork: "/images/games/jugaad.jpg",
    artworkAlt:
      "Wooden workshop table with crossed brass wrenches, bamboo gears, and warm lantern light",
    screenshots: [
      {
        src: "/images/games/jugaad.jpg",
        alt: "Jugaad workshop table with brass tools and gears",
      },
      {
        src: "/images/world-diorama.jpg",
        alt: "Windmill workshop on ancient banyan roots",
      },
      {
        src: "/images/studio-workspace.jpg",
        alt: "Behind-the-scenes studio craft",
      },
      {
        src: "/images/our-world-map.jpg",
        alt: "Grove World diorama",
      },
    ],
  },
  {
    slug: "jalebi-wala",
    title: "Jalebi Wala",
    subtitle: "Mela Sweet-Shop Craft",
    shortTag: "Simulation • Mobile",
    genre: "Simulation",
    categories: ["Casual"],
    region: "Festivals",
    platform: "Android • iOS",
    platforms: ["Android", "iOS", "In Development"],
    summary:
      "A portrait cooking and sweet-shop simulation inspired by Indian mela stalls. Draw every jalebi freehand in a hot kadai, dip in saffron syrup, and serve the crowd.",
    description:
      "Swirl golden batter spirals with your finger, flip at the exact crisp moment, soak in warm chashni, and upgrade your bustling mela stall.",
    status: "In Development",
    accent: "marigold",
    themes: ["Freehand Drawing", "Mela Stall", "Tactile Cooking"],
    artwork: "/images/world-diorama.jpg",
    artworkAlt:
      "Warm lantern-lit Indian festival stall and courtyard diorama",
    screenshots: [
      {
        src: "/images/world-diorama.jpg",
        alt: "Mela stall diorama",
      },
      {
        src: "/images/games/chairush.jpg",
        alt: "Warm evening street food atmosphere",
      },
      {
        src: "/images/games/rangoli-rush.jpg",
        alt: "Festive evening glow",
      },
      {
        src: "/images/games/baraat.jpg",
        alt: "Celebration street lights",
      },
    ],
  },
];

export const featuredGames = gamesCatalogue.filter((game) => game.featured);

export function getGameBySlug(slug: string): GameEntry | undefined {
  return gamesCatalogue.find((g) => g.slug === slug);
}

export interface WorldRegionInfo {
  id: WorldRegion;
  name: string;
  gamesLabel: string;
  description: string;
  gameSlugs: readonly string[];
  pinPosition: { top: string; left: string };
  cameraFocus: string;
}

export const worldRegions: readonly WorldRegionInfo[] = [
  {
    id: "Streets",
    name: "Streets",
    gamesLabel: "ChaiRush • Dabba",
    description:
      "Bustling lanes, roadside tea stalls, and tiffin routes humming with everyday Indian rhythm.",
    gameSlugs: ["chai-rush", "dabba"],
    pinPosition: { top: "48%", left: "77%" },
    cameraFocus: "75% 48%",
  },
  {
    id: "Ghats",
    name: "Ghats",
    gamesLabel: "Water Woman",
    description:
      "Sun-drenched stone steps and central courtyards where balance and momentum guide every stride.",
    gameSlugs: ["water-woman"],
    pinPosition: { top: "54%", left: "48%" },
    cameraFocus: "48% 54%",
  },
  {
    id: "Festivals",
    name: "Festivals",
    gamesLabel: "Baraat • Rangoli Rush",
    description:
      "Lantern-lit courtyards, brass processions, and glowing rangoli bursting with colour and music.",
    gameSlugs: ["baraat", "rangoli-rush"],
    pinPosition: { top: "36%", left: "89%" },
    cameraFocus: "86% 36%",
  },
  {
    id: "Playgrounds",
    name: "Playgrounds",
    gamesLabel: "Jhula • Dor",
    description:
      "Ancient banyan tire swings, rooftop kites, and open skies where friendship takes flight.",
    gameSlugs: ["jhula", "dor"],
    pinPosition: { top: "70%", left: "90%" },
    cameraFocus: "85% 65%",
  },
  {
    id: "Workshop",
    name: "Workshop",
    gamesLabel: "Jugaad",
    description:
      "A mechanical wooden workshop perched on banyan roots, filled with gears, wrenches, and contraptions.",
    gameSlugs: ["jugaad"],
    pinPosition: { top: "44%", left: "18%" },
    cameraFocus: "20% 44%",
  },
  {
    id: "Kitchen",
    name: "Kitchen",
    gamesLabel: "Jalebi Wala",
    description:
      "Warm glowing mela sweet-shop stalls where golden jalebis swirl in steaming kadais.",
    gameSlugs: ["jalebi-wala"],
    pinPosition: { top: "40%", left: "45%" },
    cameraFocus: "45% 40%",
  },
];
