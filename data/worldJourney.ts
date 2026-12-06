export type ChapterMood =
  | "arrival"
  | "street"
  | "river"
  | "ascent"
  | "festival"
  | "grove";

export interface JourneyLayer {
  src: string;
  alt: string;
  /** Offset in px relative to the chapter center (creates 2.5D spatial depth) */
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  widthClass: string;
  aspectClass: string;
  isConceptArt?: boolean;
}

export interface JourneyChapter {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  mood: ChapterMood;
  /** Scroll progress center (0.0 to 1.0) */
  progressAt: number;
  /** Camera position in 3D space when focused on this chapter */
  camera: {
    x: number;
    y: number;
    z: number;
  };
  /** Chapter plane position in world Z-space */
  worldZ: number;
  associatedGameSlugs: readonly string[];
  layers: readonly JourneyLayer[];
  ctaLink?: { label: string; href: string };
}

export const worldJourneyChapters: readonly JourneyChapter[] = [
  {
    id: "arrival",
    number: "01",
    eyebrow: "The Grove Universe",
    title: "Our World",
    description:
      "A journey through the places, people and everyday moments that inspire our games.",
    mood: "arrival",
    progressAt: 0.0,
    camera: { x: 0, y: 0, z: 0 },
    worldZ: 0,
    associatedGameSlugs: [],
    layers: [
      {
        src: "/images/scenes/home-master.webp",
        alt: "Elevated Indian valley entrance overlooking distant hills, ghats, and Grove treehouse",
        offsetX: 0,
        offsetY: 0,
        offsetZ: -120,
        widthClass: "w-[92vw] max-w-[1160px]",
        aspectClass: "aspect-video",
      },
    ],
  },
  {
    id: "street-life",
    number: "02",
    eyebrow: "Chapter 02",
    title: "The Street Life",
    description:
      "Narrow neighbourhood lanes humming with roadside chai stalls, tiffin routes, and sizzling sweet shops.",
    mood: "street",
    progressAt: 0.2,
    camera: { x: -40, y: 10, z: 1200 },
    worldZ: -1200,
    associatedGameSlugs: ["chairush", "dabba", "jalebi-wala"],
    layers: [
      {
        src: "/images/news-gullyverse.jpg",
        alt: "Sunlit Indian neighbourhood street lane",
        offsetX: 40,
        offsetY: -10,
        offsetZ: -140,
        widthClass: "w-[74vw] max-w-[820px]",
        aspectClass: "aspect-video",
        isConceptArt: true,
      },
      {
        src: "/images/games/chairush.jpg",
        alt: "Roadside chai stall with steaming cups",
        offsetX: -260,
        offsetY: 85,
        offsetZ: 60,
        widthClass: "w-[36vw] max-w-[380px]",
        aspectClass: "aspect-[16/10]",
        isConceptArt: true,
      },
      {
        src: "/images/games/dabba.jpg",
        alt: "Multi-tier Indian tiffin lunchbox",
        offsetX: 290,
        offsetY: 95,
        offsetZ: 90,
        widthClass: "w-[32vw] max-w-[340px]",
        aspectClass: "aspect-[16/10]",
        isConceptArt: true,
      },
    ],
  },
  {
    id: "river-ghats",
    number: "03",
    eyebrow: "Chapter 03",
    title: "River & Ghats",
    description:
      "The path descends toward stone steps, clay water pots, and quiet currents along the riverfront.",
    mood: "river",
    progressAt: 0.4,
    camera: { x: 45, y: 55, z: 2400 },
    worldZ: -2400,
    associatedGameSlugs: ["water-woman"],
    layers: [
      {
        src: "/images/games/water-woman.jpg",
        alt: "Water Woman carrying a water pot along sunlit Indian steps",
        offsetX: -20,
        offsetY: -35,
        offsetZ: -60,
        widthClass: "w-[78vw] max-w-[880px]",
        aspectClass: "aspect-video",
        isConceptArt: true,
      },
    ],
  },
  {
    id: "workshop-play",
    number: "04",
    eyebrow: "Chapter 04",
    title: "Workshop & Ascent",
    description:
      "Climbing above the settlement into wooden platforms, rope swings, kites, and makeshift contraptions.",
    mood: "ascent",
    progressAt: 0.6,
    camera: { x: -30, y: -55, z: 3600 },
    worldZ: -3600,
    associatedGameSlugs: ["jhula", "dor", "jugaad"],
    layers: [
      {
        src: "/images/games/jhula.jpg",
        alt: "Rope swing soaring over a sunlit valley",
        offsetX: 60,
        offsetY: 20,
        offsetZ: -110,
        widthClass: "w-[68vw] max-w-[760px]",
        aspectClass: "aspect-video",
        isConceptArt: true,
      },
      {
        src: "/images/games/jugaad.jpg",
        alt: "Wooden workshop table with tools and gears",
        offsetX: -270,
        offsetY: 95,
        offsetZ: 70,
        widthClass: "w-[36vw] max-w-[380px]",
        aspectClass: "aspect-[16/10]",
        isConceptArt: true,
      },
      {
        src: "/images/games/dor.jpg",
        alt: "Two friends linked by a cord leaping across a ridge",
        offsetX: 280,
        offsetY: -65,
        offsetZ: 50,
        widthClass: "w-[34vw] max-w-[360px]",
        aspectClass: "aspect-[16/10]",
        isConceptArt: true,
      },
    ],
  },
  {
    id: "celebration",
    number: "05",
    eyebrow: "Chapter 05",
    title: "Festival Night",
    description:
      "As twilight deepens into night, courtyards glow with symmetrical rangoli, brass horns, and warm lanterns.",
    mood: "festival",
    progressAt: 0.8,
    camera: { x: 25, y: 0, z: 4800 },
    worldZ: -4800,
    associatedGameSlugs: ["rangoli-rush", "baraat"],
    layers: [
      {
        src: "/images/games/rangoli-rush.jpg",
        alt: "Symmetrical rangoli courtyard lit by warm diyas",
        offsetX: -90,
        offsetY: 10,
        offsetZ: -90,
        widthClass: "w-[64vw] max-w-[720px]",
        aspectClass: "aspect-video",
        isConceptArt: true,
      },
      {
        src: "/images/games/baraat.jpg",
        alt: "Festive brass band musician under evening lights",
        offsetX: 270,
        offsetY: 40,
        offsetZ: 80,
        widthClass: "w-[40vw] max-w-[430px]",
        aspectClass: "aspect-[16/10]",
        isConceptArt: true,
      },
    ],
  },
  {
    id: "return-grove",
    number: "06",
    eyebrow: "Chapter 06",
    title: "Home of Grove Games",
    description:
      "This is where these worlds come from — a small studio in India turning familiar life into playable worlds.",
    mood: "grove",
    progressAt: 1.0,
    camera: { x: 0, y: 0, z: 6000 },
    worldZ: -6000,
    associatedGameSlugs: [],
    layers: [
      {
        src: "/images/studio-workspace.jpg",
        alt: "Inside the Grove Games treehouse studio overlooking the valley",
        offsetX: 0,
        offsetY: 0,
        offsetZ: -80,
        widthClass: "w-[84vw] max-w-[980px]",
        aspectClass: "aspect-video",
        isConceptArt: true,
      },
    ],
    ctaLink: { label: "Explore All Games", href: "/games" },
  },
];
