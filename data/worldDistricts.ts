export type DistrictAmbientEffect =
  | "steam"
  | "water"
  | "rangoli"
  | "lights"
  | "swing"
  | "gears"
  | "warmth";

export interface OurWorldLayerSpec {
  id:
    | "atmosphere"
    | "rear-environment"
    | "tree"
    | "districts"
    | "roots-and-platforms"
    | "foreground";
  src: string | null;
  expectedPath: string;
  alt: string;
  /** Maximum pointer parallax amplitude in px (Section 9 spec) */
  maxParallaxPx: number;
}

/**
 * 6-layer 2.5D environmental manifest for /our-world.
 * Falls back to the single clean world-diorama.jpg until master.webp &
 * separated transparent layers are supplied in /public/images/scenes/our-world/.
 */
export const ourWorldSceneLayers: {
  masterFallback: string;
  expectedMasterPath: string;
  layers: readonly OurWorldLayerSpec[];
} = {
  masterFallback: "/images/world-diorama.jpg",
  expectedMasterPath: "/images/scenes/our-world/master.webp",
  layers: [
    {
      id: "atmosphere",
      src: null,
      expectedPath: "/images/scenes/our-world/background.webp",
      alt: "Deep teal atmosphere, distant vegetation, and water horizon",
      maxParallaxPx: 4,
    },
    {
      id: "rear-environment",
      src: null,
      expectedPath: "/images/scenes/our-world/rear-environment.png",
      alt: "Rear branches, elevated buildings, and background foliage",
      maxParallaxPx: 7,
    },
    {
      id: "tree",
      src: null,
      expectedPath: "/images/scenes/our-world/tree.png",
      alt: "Ancient banyan trunk, large branches, and hanging roots",
      maxParallaxPx: 11,
    },
    {
      id: "districts",
      src: null,
      expectedPath: "/images/scenes/our-world/districts.png",
      alt: "Interconnected Indian neighbourhood districts",
      maxParallaxPx: 16,
    },
    {
      id: "roots-and-platforms",
      src: null,
      expectedPath: "/images/scenes/our-world/roots-and-platforms.png",
      alt: "Exposed roots, stone staircases, wooden bridges, and river ghats",
      maxParallaxPx: 22,
    },
    {
      id: "foreground",
      src: null,
      expectedPath: "/images/scenes/our-world/foreground.png",
      alt: "Foreground vegetation, rocks, and overlapping branches",
      maxParallaxPx: 28,
    },
  ],
};

export interface WorldDistrict {
  id: string;
  number: string;
  name: string;
  description: string;
  associatedGameSlugs: readonly string[];
  /** Optional dedicated close-up (/images/scenes/our-world/districts/<id>.webp) */
  closeupImage?: string;
  expectedCloseupPath: string;
  /** Coordinates aligned to the active master diorama */
  worldPosition: { top: string; left: string };
  cameraOrigin: string;
  cameraZoom: number;
  ambientEffect: DistrictAmbientEffect;
}

export const worldDistricts: readonly WorldDistrict[] = [
  {
    id: "streets",
    number: "01",
    name: "The Streets",
    description:
      "A lively miniature Indian neighbourhood street with a roadside chai stall, rooftop water tanks, and tiffin delivery paths.",
    associatedGameSlugs: ["chairush", "dabba"],
    expectedCloseupPath: "/images/scenes/our-world/districts/streets.webp",
    worldPosition: { top: "49%", left: "77%" },
    cameraOrigin: "77% 49%",
    cameraZoom: 1.45,
    ambientEffect: "steam",
  },
  {
    id: "ghats",
    number: "02",
    name: "River Ghats",
    description:
      "Stone steps descending toward reflective water at the base of the ancient banyan roots, lined with clay pots and boats.",
    associatedGameSlugs: ["water-woman"],
    expectedCloseupPath: "/images/scenes/our-world/districts/river-ghats.webp",
    worldPosition: { top: "56%", left: "48%" },
    cameraOrigin: "48% 56%",
    cameraZoom: 1.42,
    ambientEffect: "water",
  },
  {
    id: "courtyard",
    number: "03",
    name: "The Courtyard",
    description:
      "The heart of the neighbourhood where people gather, create, and celebrate together around a symmetrical rangoli.",
    associatedGameSlugs: ["rangoli-rush"],
    expectedCloseupPath: "/images/scenes/our-world/districts/courtyard.webp",
    worldPosition: { top: "39%", left: "49%" },
    cameraOrigin: "49% 39%",
    cameraZoom: 1.5,
    ambientEffect: "rangoli",
  },
  {
    id: "festival-lane",
    number: "04",
    name: "Festival Lane",
    description:
      "A connected residential passage draped in marigold garlands, fabric canopies, string lights, and brass instruments.",
    associatedGameSlugs: ["baraat"],
    expectedCloseupPath: "/images/scenes/our-world/districts/festival-lane.webp",
    worldPosition: { top: "36%", left: "89%" },
    cameraOrigin: "86% 36%",
    cameraZoom: 1.48,
    ambientEffect: "lights",
  },
  {
    id: "playground",
    number: "05",
    name: "The Playground",
    description:
      "Elevated branch platforms, rope bridges, kites, and a suspended swing anchored naturally to the ancient tree.",
    associatedGameSlugs: ["jhula", "dor"],
    expectedCloseupPath: "/images/scenes/our-world/districts/playground.webp",
    worldPosition: { top: "68%", left: "90%" },
    cameraOrigin: "86% 64%",
    cameraZoom: 1.45,
    ambientEffect: "swing",
  },
  {
    id: "workshop",
    number: "06",
    name: "The Workshop",
    description:
      "A wooden engineering workshop perched on banyan roots, outfitted with tools, wheels, fans, and improvised contraptions.",
    associatedGameSlugs: ["jugaad"],
    expectedCloseupPath: "/images/scenes/our-world/districts/workshop.webp",
    worldPosition: { top: "43%", left: "19%" },
    cameraOrigin: "20% 43%",
    cameraZoom: 1.48,
    ambientEffect: "gears",
  },
  {
    id: "sweet-shop",
    number: "07",
    name: "The Sweet Shop",
    description:
      "A warm-lit traditional Indian sweet shop beside the market lane, built around bubbling kadais and golden jalebis.",
    associatedGameSlugs: ["jalebi-wala"],
    expectedCloseupPath: "/images/scenes/our-world/districts/sweet-shop.webp",
    worldPosition: { top: "53%", left: "67%" },
    cameraOrigin: "67% 53%",
    cameraZoom: 1.48,
    ambientEffect: "warmth",
  },
];

export function getDistrictById(id: string | null): WorldDistrict | null {
  if (!id) return null;
  return worldDistricts.find((d) => d.id === id) ?? null;
}
