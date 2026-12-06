export type SceneId = "home" | "games" | "our-world" | "studio" | "news" | "contact";

export type SpriteAnimationType =
  | "drift"
  | "sway"
  | "flicker"
  | "train"
  | "shimmer";

export interface SceneImageLayer {
  /** Path relative to /public (set to null until supplied) */
  src: string | null;
  alt: string;
  /** CSS object-position, e.g. "center" or "75% 30%" */
  objectPosition?: string;
  /** Depth multiplier for mouse parallax (0 = static, 1 = subtle, 2.5 = foreground) */
  parallaxFactor: number;
  /** Preserve crisp nearest-neighbor edges for pixel-art assets */
  pixelArt?: boolean;
}

export interface SceneSpriteLayer {
  id: string;
  /** Path relative to /public (set to null until supplied) */
  src: string | null;
  alt: string;
  animation: SpriteAnimationType;
  /** Positioning classes inside the scene container */
  positionClass: string;
  pixelArt?: boolean;
}

export interface SceneConfig {
  id: SceneId;
  background: SceneImageLayer;
  midground?: SceneImageLayer;
  foreground?: SceneImageLayer;
  sprites: readonly SceneSpriteLayer[];
}

/**
 * Centralised environmental scene manifest.
 * Replace `src` values (or populate midground/foreground/sprites) with
 * production pixel-art layers in /public/images/scenes/ without editing UI components.
 */
export const sceneManifest: Record<SceneId, SceneConfig> = {
  home: {
    id: "home",
    background: {
      src: "/images/scenes/home-master.webp",
      alt: "Pixel-art Indian valley with historic fort, Hanuman statue and saffron flag, railway viaduct train, riverside ghats, agricultural fields, and Grove Games studio treehouse with three developers overlooking the landscape",
      objectPosition: "center",
      parallaxFactor: 0,
      pixelArt: true,
    },
    midground: {
      src: null, // Drop in e.g. "/images/scenes/home/midground.png"
      alt: "Stone railway viaduct, ghats, temple, and hillside settlements",
      objectPosition: "center",
      parallaxFactor: 0.9,
      pixelArt: true,
    },
    foreground: {
      src: null, // Drop in e.g. "/images/scenes/home/foreground.png"
      alt: "Ancient banyan tree, Grove studio treehouse, banner, rocks, and three developers",
      objectPosition: "center",
      parallaxFactor: 1.6,
      pixelArt: true,
    },
    sprites: [
      {
        id: "home-clouds",
        src: null, // "/images/scenes/home/sprite-clouds.png"
        alt: "Drifting distant clouds",
        animation: "drift",
        positionClass: "top-[10%] left-[12%] w-72 h-24",
        pixelArt: true,
      },
      {
        id: "home-train",
        src: null, // "/images/scenes/home/sprite-train.png"
        alt: "Passenger train crossing the stone viaduct",
        animation: "train",
        positionClass: "top-[48%] left-0 w-48 h-12",
        pixelArt: true,
      },
      {
        id: "home-flag",
        src: null, // "/images/scenes/home/sprite-flag.png"
        alt: "Saffron flag waving beside the Hanuman hill",
        animation: "sway",
        positionClass: "top-[28%] left-[44%] w-8 h-12",
        pixelArt: true,
      },
      {
        id: "home-banner",
        src: null, // "/images/scenes/home/sprite-banner.png"
        alt: "Grove fabric banner moving in the breeze",
        animation: "sway",
        positionClass: "top-[24%] right-[16%] w-16 h-32",
        pixelArt: true,
      },
      {
        id: "home-water",
        src: null, // "/images/scenes/home/sprite-water.png"
        alt: "River reflection shimmer",
        animation: "shimmer",
        positionClass: "bottom-[16%] left-[34%] w-64 h-16",
        pixelArt: true,
      },
    ],
  },
  games: {
    id: "games",
    background: {
      // Drop in "/images/scenes/games-master.webp" when supplied; uses left fort ridge from home-master meanwhile
      src: "/images/scenes/home-master.webp",
      alt: "Historic Indian stone fort on a forested hillside overlooking the Grove valley",
      objectPosition: "12% 38%",
      parallaxFactor: 0.25,
      pixelArt: true,
    },
    midground: {
      src: null,
      alt: "Forested ridge and fort battlements",
      parallaxFactor: 0.6,
      pixelArt: true,
    },
    sprites: [],
  },
  "our-world": {
    id: "our-world",
    background: {
      src: "/images/world-diorama.jpg",
      alt: "Miniature Indian banyan-tree neighbourhood",
      objectPosition: "center",
      parallaxFactor: 0.5,
      pixelArt: true,
    },
    sprites: [],
  },
  studio: {
    id: "studio",
    background: {
      src: "/images/studio-workspace.jpg",
      alt: "Grove Games treehouse studio interior overlooking the Indian valley",
      objectPosition: "center",
      parallaxFactor: 0.4,
      pixelArt: true,
    },
    sprites: [],
  },
  news: {
    id: "news",
    background: {
      src: "/images/games/dor.jpg",
      alt: "Nighttime campsite in the Grove universe",
      objectPosition: "70% 35%",
      parallaxFactor: 0.35,
      pixelArt: true,
    },
    sprites: [],
  },
  contact: {
    id: "contact",
    background: {
      src: null,
      alt: "Grove studio entrance",
      parallaxFactor: 0.3,
      pixelArt: true,
    },
    sprites: [],
  },
};
