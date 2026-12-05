export type DistrictAmbientEffect =
  | "steam"
  | "water"
  | "rangoli"
  | "lights"
  | "swing"
  | "gears"
  | "warmth";

export interface WorldDistrict {
  id: string;
  number: string;
  name: string;
  description: string;
  associatedGameSlugs: readonly string[];
  /** Percentage coordinates aligned to the miniature banyan diorama */
  worldPosition: { top: string; left: string };
  /** CSS transform-origin for smooth 2.5D camera focus */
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
      "A lively miniature Indian neighbourhood street with a roadside chai stall, fabric awnings, and tiffin delivery paths.",
    associatedGameSlugs: ["chairush", "dabba"],
    worldPosition: { top: "49%", left: "77%" },
    cameraOrigin: "77% 49%",
    cameraZoom: 1.55,
    ambientEffect: "steam",
  },
  {
    id: "ghats",
    number: "02",
    name: "River Ghats",
    description:
      "Stone steps descending toward the water at the base of the ancient banyan roots, lined with clay pots and footpaths.",
    associatedGameSlugs: ["water-woman"],
    worldPosition: { top: "56%", left: "48%" },
    cameraOrigin: "48% 56%",
    cameraZoom: 1.5,
    ambientEffect: "water",
  },
  {
    id: "courtyard",
    number: "03",
    name: "The Courtyard",
    description:
      "An open residential courtyard surrounded by traditional homes and plants, centred around a symmetrical rangoli.",
    associatedGameSlugs: ["rangoli-rush"],
    worldPosition: { top: "39%", left: "49%" },
    cameraOrigin: "49% 39%",
    cameraZoom: 1.65,
    ambientEffect: "rangoli",
  },
  {
    id: "festival-lane",
    number: "04",
    name: "Festival Lane",
    description:
      "A celebratory corner draped in marigold garlands, fabric canopies, string lights, and brass instruments.",
    associatedGameSlugs: ["baraat"],
    worldPosition: { top: "36%", left: "89%" },
    cameraOrigin: "86% 36%",
    cameraZoom: 1.6,
    ambientEffect: "lights",
  },
  {
    id: "playground",
    number: "05",
    name: "The Playground",
    description:
      "Elevated branches, rope bridges, kites, and a hanging tire swing anchored naturally to the ancient tree.",
    associatedGameSlugs: ["jhula", "dor"],
    worldPosition: { top: "68%", left: "90%" },
    cameraOrigin: "86% 64%",
    cameraZoom: 1.55,
    ambientEffect: "swing",
  },
  {
    id: "workshop",
    number: "06",
    name: "The Workshop",
    description:
      "A wooden engineering workshop perched on banyan roots, outfitted with tools, wheels, and wind-powered contraptions.",
    associatedGameSlugs: ["jugaad"],
    worldPosition: { top: "43%", left: "19%" },
    cameraOrigin: "20% 43%",
    cameraZoom: 1.6,
    ambientEffect: "gears",
  },
  {
    id: "sweet-shop",
    number: "07",
    name: "The Sweet Shop",
    description:
      "A warm-lit traditional shopfront beside the market lane, crafted around bubbling kadais and golden sweet displays.",
    associatedGameSlugs: ["jalebi-wala"],
    worldPosition: { top: "53%", left: "67%" },
    cameraOrigin: "67% 53%",
    cameraZoom: 1.6,
    ambientEffect: "warmth",
  },
];

export function getDistrictById(id: string | null): WorldDistrict | null {
  if (!id) return null;
  return worldDistricts.find((d) => d.id === id) ?? null;
}
