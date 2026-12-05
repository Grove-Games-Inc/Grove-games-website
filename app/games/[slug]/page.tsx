import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GameDetailClient } from "@/components/sections/GameDetailClient";
import { gamesCatalogue, getGameBySlug } from "@/data/games";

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
  return {
    title: game.title,
    description: game.summary,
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

  return (
    <div className="flex min-h-dvh flex-col bg-[#07161B] text-ivory-white">
      <Header />
      <main id="main-content" className="flex-1 pt-28 pb-24 sm:pt-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <GameDetailClient game={game} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
