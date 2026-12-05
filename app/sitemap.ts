import type { MetadataRoute } from "next";
import { gamesCatalogue } from "@/data/games";
import { newsArticles } from "@/data/news";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://grovegames.in";

  const staticRoutes = [
    "",
    "/games",
    "/our-world",
    "/studio",
    "/about",
    "/news",
    "/contact",
    "/careers",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-06"),
  }));

  const gameRoutes = gamesCatalogue.map((game) => ({
    url: `${baseUrl}/games/${game.slug}`,
    lastModified: new Date("2026-12-06"),
  }));

  const newsRoutes = newsArticles.map((article) => ({
    url: `${baseUrl}/news/${article.slug}`,
    lastModified: new Date("2026-12-06"),
  }));

  return [...staticRoutes, ...gameRoutes, ...newsRoutes];
}
