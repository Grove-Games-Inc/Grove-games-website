export type GameStatus = "Playable Prototype" | "In Development" | "Concept";

export type MediaClassification =
  | "Official promotional artwork"
  | "Actual gameplay screenshot"
  | "Actual gameplay recording"
  | "Concept artwork"
  | "Temporary placeholder";

export type GameGenre =
  | "Action"
  | "Adventure"
  | "Arcade"
  | "Casual"
  | "Simulation"
  | "Multiplayer"
  | "Physics";

export type WorldRegion =
  | "Streets"
  | "Ghats"
  | "Festivals"
  | "Playgrounds"
  | "Workshop"
  | "Kitchen";

export interface GameTheme {
  /** Primary game-specific accent hex */
  primary: string;
  /** Secondary highlight hex */
  accent: string;
  /** Subtle tinted surface hex */
  surface: string;
}

export interface GameScreenshot {
  src: string;
  alt: string;
  classification: MediaClassification;
}

export interface GameEntry {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortTag: string;
  shortDescription: string;
  fullDescription: string;
  genres: readonly GameGenre[];
  region: WorldRegion;
  platforms: readonly string[];
  status: GameStatus;
  theme: GameTheme;
  /** Active cover path (falls back to concept/placeholder until /games/<slug>/cover.webp is supplied) */
  coverImage: string;
  coverAlt: string;
  coverPosition: string;
  coverClassification: MediaClassification;
  /** Active hero path */
  heroImage: string;
  heroPosition: string;
  /** Optional SVG brand logo at /images/games/<slug>/logo.svg */
  logo?: string;
  /** Optional 1200x630 social sharing image at /images/games/<slug>/og-image.webp */
  ogImage?: string;
  approvalStatus: "Approved" | "Pending Production Assets";
  screenshots: readonly GameScreenshot[];
  trailer?: string;
  previewVideo?: string;
  features: readonly string[];
  mechanics: readonly string[];
  releaseDate?: string;
  playUrl?: string;
  downloadUrl?: string;
  relatedGames: readonly string[];
  featured?: boolean;
}

export const preferredGenreOrder: readonly GameGenre[] = [
  "Action",
  "Adventure",
  "Arcade",
  "Casual",
  "Simulation",
  "Multiplayer",
  "Physics",
] as const;

export const gamesCatalogue: readonly GameEntry[] = [
  {
    id: "water-woman",
    slug: "water-woman",
    title: "Water Woman",
    tagline: "Every drop counts.",
    shortTag: "Arcade • Web Prototype",
    shortDescription:
      "A movement-based arcade game where players carry a water pot, collect water and navigate challenging environments. Master balance, sliding, dodging and timing while protecting your water supply.",
    fullDescription:
      "Play as a young woman balancing a clay water pot overhead while sliding and gliding through vibrant Indian settlements. Every lean, dodge, and turn affects the water you carry—keep your rhythm steady, gather water along the route, and protect every drop.",
    genres: ["Action", "Arcade", "Casual"],
    region: "Ghats",
    platforms: ["Web (Playable Prototype)"],
    status: "Playable Prototype",
    theme: {
      primary: "#2C8C99",
      accent: "#C86D51",
      surface: "#0A242B",
    },
    coverImage: "/images/games/water-woman.jpg",
    coverAlt:
      "Concept artwork of Water Woman carrying a water pot through a sunlit Indian street",
    coverPosition: "50% 42%",
    coverClassification: "Concept artwork",
    heroImage: "/images/games/water-woman.jpg",
    heroPosition: "50% 42%",
    approvalStatus: "Pending Production Assets",
    screenshots: [
      {
        src: "/images/games/water-woman.jpg",
        alt: "Water Woman running through a sunlit Indian street with a water pot",
        classification: "Concept artwork",
      },
      {
        src: "/images/news-gullyverse.jpg",
        alt: "Sunlit Indian settlement lane concept",
        classification: "Concept artwork",
      },
      {
        src: "/images/scenes/home-master.webp",
        alt: "Riverside ghats and valley environment",
        classification: "Official promotional artwork",
      },
    ],
    features: [
      "Overhead pot-balance movement and momentum",
      "Dynamic dodging and sliding through Indian streetscapes",
      "Playable browser prototype available now",
    ],
    mechanics: [
      "Balance Control — Counteract tilt while weaving past obstacles.",
      "Water Collection — Gather water along the path without spilling.",
      "Flow & Timing — Chain clean dodges to maintain speed.",
    ],
    playUrl: "https://waterwoman.vercel.app",
    relatedGames: ["jhula", "chairush", "dabba"],
    featured: true,
  },
  {
    id: "chairush",
    slug: "chairush",
    title: "ChaiRush",
    tagline: "Good chai. Absolute chaos.",
    shortTag: "Arcade • Time Management",
    shortDescription:
      "A fast-paced arcade experience inspired by preparing and serving chai. Master timing, accuracy and increasingly challenging customer orders.",
    fullDescription:
      "Step behind a bustling Indian roadside chai stall. Simmer tea, balance milk and spices, pour steaming glass cups with precision, and keep pace with a lively street crowd.",
    genres: ["Action", "Arcade", "Casual"],
    region: "Streets",
    platforms: ["In Development"],
    status: "In Development",
    theme: {
      primary: "#D98A32",
      accent: "#B86B43",
      surface: "#1E140E",
    },
    coverImage: "/images/games/chairush.jpg",
    coverAlt:
      "Concept artwork of steaming chai cups on a wooden Indian roadside stall counter",
    coverPosition: "50% 55%",
    coverClassification: "Concept artwork",
    heroImage: "/images/games/chairush.jpg",
    heroPosition: "50% 55%",
    approvalStatus: "Pending Production Assets",
    screenshots: [
      {
        src: "/images/games/chairush.jpg",
        alt: "Steaming chai cups at twilight",
        classification: "Concept artwork",
      },
      {
        src: "/images/news-gullyverse.jpg",
        alt: "Bustling street stall surroundings",
        classification: "Concept artwork",
      },
    ],
    features: [
      "Satisfying pouring and brewing interactions",
      "Escalating street-crowd orders and rush waves",
      "Warm amber tea-stall atmosphere",
    ],
    mechanics: [
      "Brew Timing — Watch the kettle boil without burning the batch.",
      "Order Accuracy — Match custom spice and sweetness requests.",
      "Pour Precision — Fill cups cleanly under pressure.",
    ],
    relatedGames: ["dabba", "jalebi-wala", "water-woman"],
    featured: true,
  },
  {
    id: "dabba",
    slug: "dabba",
    title: "Dabba",
    tagline: "Lunch has never been this complicated.",
    shortTag: "Arcade • Logistics",
    shortDescription:
      "An experience inspired by the organisation, movement and delivery of Indian lunchboxes, built around timing, coordination and precision.",
    fullDescription:
      "Inspired by India's iconic tiffin-delivery networks, Dabba challenges you to sort stainless steel lunchboxes, coordinate local street routes, and deliver every meal hot and intact.",
    genres: ["Adventure", "Arcade", "Casual"],
    region: "Streets",
    platforms: ["In Development"],
    status: "In Development",
    theme: {
      primary: "#7D8B8E",
      accent: "#4E7A5B",
      surface: "#121E1D",
    },
    coverImage: "/images/games/dabba.jpg",
    coverAlt:
      "Concept artwork of a multi-tier Indian tiffin dabba on a sunlit table",
    coverPosition: "50% 45%",
    coverClassification: "Concept artwork",
    heroImage: "/images/games/dabba.jpg",
    heroPosition: "50% 45%",
    approvalStatus: "Pending Production Assets",
    screenshots: [
      {
        src: "/images/games/dabba.jpg",
        alt: "Multi-tier tiffin dabba concept",
        classification: "Concept artwork",
      },
      {
        src: "/images/news-gullyverse.jpg",
        alt: "Local street delivery route",
        classification: "Concept artwork",
      },
    ],
    features: [
      "Tactile stainless-steel tiffin sorting and stacking",
      "Route coordination through lively Indian streets",
      "Precision timing under escalating lunch-hour pressure",
    ],
    mechanics: [
      "Stack & Sort — Group lunchboxes by destination and colour code.",
      "Route Coordination — Keep handoffs moving without bottlenecks.",
    ],
    relatedGames: ["chairush", "jugaad", "jalebi-wala"],
    featured: true,
  },
  {
    id: "rangoli-rush",
    slug: "rangoli-rush",
    title: "Rangoli Rush",
    tagline: "Turn chaos into colour.",
    shortTag: "Creative Arcade • Casual",
    shortDescription:
      "A visually satisfying creative game centred on constructing beautiful rangoli patterns. The resulting artwork should feel coherent, intricate and intentionally designed.",
    fullDescription:
      "Transform scattered coloured powders into symmetrical, glowing rangoli compositions across traditional Indian courtyards through rhythmic, intentional pattern-making.",
    genres: ["Arcade", "Casual"],
    region: "Festivals",
    platforms: ["In Development"],
    status: "In Development",
    theme: {
      primary: "#E3A52E",
      accent: "#C84B6B",
      surface: "#191722",
    },
    coverImage: "/images/games/rangoli-rush.jpg",
    coverAlt:
      "Concept artwork of a symmetrical colourful rangoli pattern on a courtyard floor",
    coverPosition: "50% 50%",
    coverClassification: "Concept artwork",
    heroImage: "/images/games/rangoli-rush.jpg",
    heroPosition: "50% 50%",
    approvalStatus: "Pending Production Assets",
    screenshots: [
      {
        src: "/images/games/rangoli-rush.jpg",
        alt: "Symmetrical rangoli courtyard pattern",
        classification: "Concept artwork",
      },
    ],
    features: [
      "Intricate symmetrical rangoli pattern construction",
      "Vibrant coloured powder visual transformations",
      "Courtyard settings lit by warm diyas",
    ],
    mechanics: [
      "Symmetry & Placement — Complete geometric motifs cleanly.",
      "Colour Flow — Combine pigments for cohesive courtyard designs.",
    ],
    relatedGames: ["baraat", "jalebi-wala", "dabba"],
    featured: true,
  },
  {
    id: "dor",
    slug: "dor",
    title: "Dor",
    tagline: "Connected by a thread.",
    shortTag: "Physics • Cooperative",
    shortDescription:
      "A cooperative physics-driven experience built around rope-based movement and coordination. Players use timing, momentum and teamwork to overcome environmental challenges.",
    fullDescription:
      "Two partners, one shared cord. Swing across open ridges, anchor each other through tricky terrain, and turn shared momentum into expressive cooperative traversal.",
    genres: ["Adventure", "Multiplayer", "Physics"],
    region: "Playgrounds",
    platforms: ["In Development"],
    status: "In Development",
    theme: {
      primary: "#5EA4C9",
      accent: "#CBB68E",
      surface: "#122129",
    },
    coverImage: "/images/games/dor.jpg",
    coverAlt:
      "Concept artwork of two characters connected by a rope leaping across a sunset ridge",
    coverPosition: "52% 48%",
    coverClassification: "Concept artwork",
    heroImage: "/images/games/dor.jpg",
    heroPosition: "52% 48%",
    approvalStatus: "Pending Production Assets",
    screenshots: [
      {
        src: "/images/games/dor.jpg",
        alt: "Two connected characters leaping across a ridge",
        classification: "Concept artwork",
      },
      {
        src: "/images/games/jhula.jpg",
        alt: "Open landscape traversal concept",
        classification: "Concept artwork",
      },
    ],
    features: [
      "Rope-physics cooperative movement",
      "Shared momentum and anchor mechanics",
      "Expressive environmental platforming",
    ],
    mechanics: [
      "Tethered Momentum — Swing and launch using rope tension.",
      "Cooperative Timing — Coordinate leaps and anchors together.",
    ],
    relatedGames: ["jhula", "jugaad", "water-woman"],
    featured: true,
  },
  {
    id: "baraat",
    slug: "baraat",
    title: "Baraat",
    tagline: "Keep the celebration moving.",
    shortTag: "Rhythm • Arcade",
    shortDescription:
      "An energetic experience inspired by music, rhythm and the joyful chaos of an Indian wedding procession.",
    fullDescription:
      "Lead a vibrant brass band through lantern-lit streets! Hit rhythmic cues, coordinate dancers and musicians, and keep the celebratory energy flowing.",
    genres: ["Action", "Arcade", "Casual"],
    region: "Festivals",
    platforms: ["In Development"],
    status: "In Development",
    theme: {
      primary: "#E69F24",
      accent: "#B83228",
      surface: "#231214",
    },
    coverImage: "/images/games/baraat.jpg",
    coverAlt:
      "Concept artwork of an Indian wedding brass band musician under festive lights",
    coverPosition: "48% 35%",
    coverClassification: "Concept artwork",
    heroImage: "/images/games/baraat.jpg",
    heroPosition: "48% 35%",
    approvalStatus: "Pending Production Assets",
    screenshots: [
      {
        src: "/images/games/baraat.jpg",
        alt: "Brass band musician under festive lights",
        classification: "Concept artwork",
      },
      {
        src: "/images/games/rangoli-rush.jpg",
        alt: "Festive evening celebration",
        classification: "Concept artwork",
      },
    ],
    features: [
      "Rhythm-driven wedding procession gameplay",
      "Festive brass horns and celebratory lighting",
      "Lively crowd movement and timing",
    ],
    mechanics: [
      "Rhythm Cues — Match beat patterns to energise the procession.",
      "Crowd Flow — Keep musicians and guests moving together.",
    ],
    relatedGames: ["rangoli-rush", "chairush", "jhula"],
  },
  {
    id: "jhula",
    slug: "jhula",
    title: "Jhula",
    tagline: "Let go. Fly further.",
    shortTag: "Endless Arcade • Physics",
    shortDescription:
      "An endlessly replayable momentum-based swinging game. Build speed, release at the right moment, travel through beautiful environments and maintain your flow.",
    fullDescription:
      "Pump your swing to build arc velocity, release at the apex, and soar across sunlit Indian valleys and ancient trees in a pure physics-driven flow state.",
    genres: ["Action", "Adventure", "Arcade", "Physics"],
    region: "Playgrounds",
    platforms: ["In Development"],
    status: "In Development",
    theme: {
      primary: "#6AB0D4",
      accent: "#659B5E",
      surface: "#0F2224",
    },
    coverImage: "/images/games/jhula.jpg",
    coverAlt:
      "Concept artwork of a girl swinging high on a rope swing over a golden valley",
    coverPosition: "50% 38%",
    coverClassification: "Concept artwork",
    heroImage: "/images/games/jhula.jpg",
    heroPosition: "50% 38%",
    approvalStatus: "Pending Production Assets",
    screenshots: [
      {
        src: "/images/games/jhula.jpg",
        alt: "Swinging high over a sunlit valley",
        classification: "Concept artwork",
      },
      {
        src: "/images/games/dor.jpg",
        alt: "Open sky momentum concept",
        classification: "Concept artwork",
      },
    ],
    features: [
      "Momentum-based pendulum swinging physics",
      "Expansive sunlit natural landscapes",
      "Endlessly replayable flow-state traversal",
    ],
    mechanics: [
      "Build Arc Speed — Time pumps at the bottom of the swing.",
      "Precision Release — Let go at peak angle to fly further.",
    ],
    relatedGames: ["dor", "water-woman", "jugaad"],
  },
  {
    id: "jugaad",
    slug: "jugaad",
    title: "Jugaad",
    tagline: "If it works, it works.",
    shortTag: "Sandbox • Physics",
    shortDescription:
      "A creative engineering sandbox where players construct unconventional machines using wheels, fans, ropes, platforms and other components to overcome challenges across land, water and air.",
    fullDescription:
      "Combine everyday mechanical parts—wheels, fans, ropes, springs, and wooden frames—into improvised contraptions and vehicles. Test wild ideas, iterate on physics failures, and solve challenges your own way.",
    genres: ["Adventure", "Physics"],
    region: "Workshop",
    platforms: ["In Development"],
    status: "In Development",
    theme: {
      primary: "#D99A39",
      accent: "#738285",
      surface: "#1A1916",
    },
    coverImage: "/images/games/jugaad.jpg",
    coverAlt:
      "Concept artwork of a wooden workshop table with brass wrenches and mechanical gears",
    coverPosition: "50% 52%",
    coverClassification: "Concept artwork",
    heroImage: "/images/games/jugaad.jpg",
    heroPosition: "50% 52%",
    approvalStatus: "Pending Production Assets",
    screenshots: [
      {
        src: "/images/games/jugaad.jpg",
        alt: "Workshop table with tools and gears",
        classification: "Concept artwork",
      },
      {
        src: "/images/world-diorama.jpg",
        alt: "Mechanical workshop inside the Grove neighbourhood",
        classification: "Concept artwork",
      },
    ],
    features: [
      "Open-ended contraption and vehicle building",
      "Modular wheels, fans, ropes, and platforms",
      "Land, water, and air physics experimentation",
    ],
    mechanics: [
      "Assemble & Wire — Connect structural and powered components.",
      "Test & Iterate — Refine balance, thrust, and durability.",
    ],
    relatedGames: ["dor", "dabba", "jhula"],
    featured: true,
  },
  {
    id: "jalebi-wala",
    slug: "jalebi-wala",
    title: "Jalebi Wala",
    tagline: "Give deliciousness a little twist.",
    shortTag: "Simulation • Casual",
    shortDescription:
      "A mobile-first cooking and shop-management game where players draw jalebis freehand, fry both sides in a traditional kadai, dip them in sugar syrup and serve customers before their patience runs out.",
    fullDescription:
      "Swirl golden batter spirals freehand into bubbling oil, flip each jalebi at the right crisp moment, soak in warm sugar syrup, and serve eager customers at your traditional sweet shop.",
    genres: ["Casual", "Simulation"],
    region: "Kitchen",
    platforms: ["Mobile-First (In Development)"],
    status: "In Development",
    theme: {
      primary: "#F09B36",
      accent: "#F4E5C6",
      surface: "#21150D",
    },
    coverImage: "/images/world-diorama.jpg",
    coverAlt:
      "Temporary placeholder diorama artwork representing the sweet-shop stall",
    coverPosition: "55% 45%",
    coverClassification: "Temporary placeholder",
    heroImage: "/images/world-diorama.jpg",
    heroPosition: "55% 45%",
    approvalStatus: "Pending Production Assets",
    screenshots: [
      {
        src: "/images/world-diorama.jpg",
        alt: "Traditional stall diorama placeholder",
        classification: "Temporary placeholder",
      },
      {
        src: "/images/games/chairush.jpg",
        alt: "Warm evening street shop lighting",
        classification: "Concept artwork",
      },
    ],
    features: [
      "Freehand jalebi batter drawing in a traditional kadai",
      "Two-sided frying and sugar-syrup dipping",
      "Customer patience and shop-management loop",
    ],
    mechanics: [
      "Freehand Swirl — Draw clean spirals directly into hot oil.",
      "Fry & Dip — Flip evenly and soak in warm syrup before serving.",
    ],
    relatedGames: ["chairush", "dabba", "rangoli-rush"],
  },
];

export const featuredGames = gamesCatalogue.filter((game) => game.featured);

/** Only returns genres that actually have at least one game in the catalogue */
export function getAvailableGenres(): readonly GameGenre[] {
  const present = new Set<GameGenre>();
  for (const game of gamesCatalogue) {
    for (const genre of game.genres) {
      present.add(genre);
    }
  }
  return preferredGenreOrder.filter((g) => present.has(g));
}

export function getGameBySlug(slug: string): GameEntry | undefined {
  return gamesCatalogue.find((g) => g.slug === slug);
}

export function getRelatedGames(game: GameEntry): readonly GameEntry[] {
  return game.relatedGames
    .map((slug) => getGameBySlug(slug))
    .filter((entry): entry is GameEntry => Boolean(entry));
}

/** Expected production asset paths per game slug */
export function getExpectedGameAssetPaths(slug: string) {
  return {
    cover: `/images/games/${slug}/cover.webp`,
    hero: `/images/games/${slug}/hero.webp`,
    logo: `/images/games/${slug}/logo.svg`,
    ogImage: `/images/games/${slug}/og-image.webp`,
    screenshotsDir: `/images/games/${slug}/screenshots/`,
    trailer: `/videos/games/${slug}/trailer.mp4`,
    preview: `/videos/games/${slug}/preview.webm`,
  } as const;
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
    gameSlugs: ["chairush", "dabba"],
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
