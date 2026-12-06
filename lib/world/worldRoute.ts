import * as THREE from "three";

export interface RouteChapterStop {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  /** Progress along CatmullRomCurve3 (0.0 to 1.0) */
  t: number;
  associatedGameSlugs: readonly string[];
  ctaLink?: { label: string; href: string };
}

/**
 * Continuous 3D world-space camera path (1 unit = 1 metre).
 * Flows physically through:
 * Entrance -> Neighbourhood Street (gentle turn) -> Descending Stone Stairs & River Ghats
 * -> Uphill Workshop & Banyan Swing Playground -> Evening Festival Courtyard -> Grove Studio Treehouse.
 */
export const routeControlPoints: readonly [number, number, number][] = [
  [0, 3.0, 20],      // 01 Arrival: elevated road overlooking valley
  [0, 1.8, 0],       // Enter neighbourhood street
  [2.5, 1.75, -18],  // Pass ChaiRush stall & residential facades
  [7.0, 1.7, -34],   // Gentle right curve past banyan tree & sweet shop
  [8.5, 0.2, -48],   // Begin descending stone staircase toward river
  [6.0, -1.5, -64],  // River Ghats waterfront (Water Woman)
  [0.0, -0.5, -80],  // Cross stone bridge & climb hillside
  [-6.5, 2.2, -96],  // Uphill Workshop (Jugaad) & Banyan Playground (Jhula, Dor)
  [-4.0, 3.2, -114], // Enter Evening Festival Courtyard (Rangoli Rush, Baraat)
  [2.0, 5.2, -132],  // Climb wooden approach toward Grove Studio Treehouse
  [4.0, 6.2, -144],  // Final elevated overlook at Grove Studio
];

export function createWorldCurve() {
  return new THREE.CatmullRomCurve3(
    routeControlPoints.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    false,
    "catmullrom",
    0.5,
  );
}

export const routeChapters: readonly RouteChapterStop[] = [
  {
    id: "arrival",
    number: "01",
    eyebrow: "The Grove Universe",
    title: "Our World",
    description:
      "A journey through the places, people and everyday moments that inspire our games.",
    t: 0.0,
    associatedGameSlugs: [],
  },
  {
    id: "street-life",
    number: "02",
    eyebrow: "Chapter 02",
    title: "Neighbourhood Street",
    description:
      "Lived-in lanes lined with weathered plaster homes, roadside chai stalls, delivery bicycles, and sweet shops.",
    t: 0.105,
    associatedGameSlugs: ["chairush", "dabba", "jalebi-wala"],
  },
  {
    id: "river-ghats",
    number: "03",
    eyebrow: "Chapter 03",
    title: "River & Ghats",
    description:
      "Descending stone steps toward reflective river currents, clay pots, and quiet wooden boats.",
    t: 0.29,
    associatedGameSlugs: ["water-woman"],
  },
  {
    id: "workshop-play",
    number: "04",
    eyebrow: "Chapter 04",
    title: "Workshop & Ascent",
    description:
      "Climbing the hillside past an open-air contraption workshop and a banyan rope swing overlooking the valley.",
    t: 0.54,
    associatedGameSlugs: ["jugaad", "jhula", "dor"],
  },
  {
    id: "festival-courtyard",
    number: "05",
    eyebrow: "Chapter 05",
    title: "Festival Courtyard",
    description:
      "As sunlight fades into warm evening, a residential courtyard glows with lanterns, marigolds, and symmetrical rangoli.",
    t: 0.76,
    associatedGameSlugs: ["rangoli-rush", "baraat"],
  },
  {
    id: "home-of-grove",
    number: "06",
    eyebrow: "Every world begins somewhere",
    title: "Grove Games",
    description:
      "Ours begins here — an independent studio in India crafting original, playable worlds.",
    t: 0.80,
    associatedGameSlugs: [],
    ctaLink: { label: "Explore Our Games", href: "/games" },
  },
];
