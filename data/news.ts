export type NewsCategory = "Devlog" | "Update" | "Announcement";

export interface NewsArticle {
  slug: string;
  category: NewsCategory;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  body: readonly string[];
  relatedGameSlug?: string;
}

export const newsCategories: readonly ("All" | NewsCategory)[] = [
  "All",
  "Devlog",
  "Update",
  "Announcement",
] as const;

export const newsArticles: readonly NewsArticle[] = [
  {
    slug: "building-the-world-of-gullyverse",
    category: "Devlog",
    title: "Building the World of GullyVerse",
    date: "Dec 2, 2026",
    readTime: "4 min read",
    excerpt:
      "How everyday Indian gullies, painted concrete, and warm twilight lighting shaped the connected visual language across our slate of games.",
    coverImage: "/images/news-gullyverse.jpg",
    coverAlt:
      "Vibrant Indian alleyway at golden hour with painted terracotta walls and warm sunlight",
    body: [
      "When we started sketching the earliest prototypes at Grove Games, we kept returning to the same feeling: the magic of an ordinary Indian evening. A tea kettle whistling on a wooden counter, bicycles leaning against weathered lime-washed walls, and warm lantern light spilling onto stone steps.",
      "Instead of treating each game as an isolated island, we began connecting them into a shared universe—Streets, Ghats, Festivals, and Playgrounds—where architecture, colour palettes, and ambient soundscapes echo from one title to the next.",
      "Across our Godot 4 and web builds, we paired deep teal twilight shadows with marigold and antique-gold highlights so every world feels grounded, tactile, and unmistakably ours.",
    ],
    relatedGameSlug: "chai-rush",
  },
  {
    slug: "water-woman-first-playtest-results",
    category: "Update",
    title: "Water Woman: First Playtest Results",
    date: "Nov 28, 2026",
    readTime: "3 min read",
    excerpt:
      "What players loved—and what we tuned—after opening our first playable browser prototype of Water Woman.",
    coverImage: "/images/games/dor.jpg",
    coverAlt:
      "Warm golden-hour horizon silhouette representing movement and balance playtests",
    body: [
      "Our browser prototype for Water Woman gave players a simple challenge: glide through motion while keeping a brass pot balanced overhead.",
      "Playtesters immediately gravitated toward the tactile sway of the pot when weaving between obstacles. Based on feedback, we tightened lean recovery windows, added clearer visual cues for water pickups, and refined touch responsiveness for mobile screens.",
      "You can still try the early playable prototype directly in your browser while we build out new ghat and street stages for Android and Windows.",
    ],
    relatedGameSlug: "water-woman",
  },
  {
    slug: "three-new-games-in-development",
    category: "Announcement",
    title: "Three New Games in Development",
    date: "Nov 20, 2026",
    readTime: "3 min read",
    excerpt:
      "Expanding our studio slate with Baraat, Jhula, and Rangoli Rush—three distinct takes on rhythm, momentum, and courtyard craft.",
    coverImage: "/images/world-diorama.jpg",
    coverAlt:
      "Miniature Indian diorama growing on ancient banyan roots",
    body: [
      "Alongside Jugaad, Dabba, ChaiRush, Dor, Jalebi Wala, and Water Woman, we are excited to share three more worlds actively taking shape inside the grove.",
      "Baraat brings festive brass-band rhythm action to mobile; Jhula explores pure pendulum-swing flow over golden-hour valleys; and Rangoli Rush turns traditional courtyard geometry into a tactile puzzle experience.",
      "Every title is being prototyped gameplay-first, with playtest builds and devlogs rolling out over the coming months.",
    ],
    relatedGameSlug: "baraat",
  },
];

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((a) => a.slug === slug);
}
