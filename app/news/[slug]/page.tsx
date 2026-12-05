import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getNewsBySlug, newsArticles } from "@/data/news";
import { getGameBySlug } from "@/data/games";

export function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedGame = article.relatedGameSlug
    ? getGameBySlug(article.relatedGameSlug)
    : undefined;

  return (
    <div className="flex min-h-dvh flex-col bg-[#07161B] text-ivory-white">
      <Header />
      <main id="main-content" className="flex-1 pt-28 pb-24 sm:pt-32">
        <article className="mx-auto max-w-4xl px-5 sm:px-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-medium text-ivory-white/80 transition-colors hover:text-antique-gold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All News</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full border border-antique-gold/50 bg-antique-gold/10 px-3 py-1 font-medium text-antique-gold">
              {article.category}
            </span>
            <span className="text-muted-sage">{article.date}</span>
            <span className="text-white/25" aria-hidden="true">
              &middot;
            </span>
            <span className="text-muted-sage">{article.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ivory-white sm:text-5xl">
            {article.title}
          </h1>

          <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-[#061216]">
            <Image
              src={article.coverImage}
              alt={article.coverAlt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover object-center"
            />
          </div>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-ivory-white/85 sm:text-lg">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {relatedGame && (
            <div className="mt-12 flex flex-col justify-between gap-4 rounded-2xl border border-antique-gold/35 bg-[#0B1E24] p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-eyebrow">FEATURED GAME</p>
                <p className="mt-1 font-display text-xl font-bold text-ivory-white">
                  {relatedGame.title} — {relatedGame.shortTag}
                </p>
              </div>
              <Link
                href={`/games/${relatedGame.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-antique-gold px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#07161B] hover:bg-root-glow"
              >
                <span>View Game</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
