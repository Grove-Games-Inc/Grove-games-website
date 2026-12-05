import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GameDetailClient } from "@/components/sections/GameDetailClient";
import {
  gamesCatalogue,
  getGameBySlug,
  getRelatedGames,
} from "@/data/games";

export function generateStaticParams() {
  return gamesCatalogue.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) {
    return { title: "Game Not Found" };
  }
  const ogImage = game.ogImage ?? game.coverImage;
  return {
    title: game.title,
    description: `${game.tagline} ${game.shortDescription}`,
    openGraph: {
      title: `${game.title} — Grove Games`,
      description: `${game.tagline} ${game.shortDescription}`,
      images: [{ url: ogImage, alt: game.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${game.title} — Grove Games`,
      description: `${game.tagline} ${game.shortDescription}`,
      images: [ogImage],
    },
  };
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const relatedGames = getRelatedGames(game);

  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />
      <main id="main-content" className="flex-1 pt-28 pb-24 sm:pt-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <GameDetailClient game={game} relatedGames={relatedGames} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
