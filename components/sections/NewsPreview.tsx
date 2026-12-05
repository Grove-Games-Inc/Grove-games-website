import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { newsArticles } from "@/data/news";

export function NewsPreview() {
  return (
    <section
      aria-labelledby="news-preview-heading"
      className="relative border-t border-white/10 bg-[#061216] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-eyebrow">NEWS &amp; UPDATES</p>
            <h2
              id="news-preview-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ivory-white sm:text-4xl"
            >
              Stories from the Grove
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-sage sm:text-base">
              Development stories, game updates, and what&apos;s next at Grove
              Games.
            </p>
          </div>

          <Link
            href="/news"
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-ivory-white transition-all hover:border-antique-gold hover:text-antique-gold"
          >
            <span>All Updates</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {newsArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/news/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0B1E24]/75 transition-all duration-300 hover:border-antique-gold/70"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="inline-block w-fit rounded-full border border-antique-gold/40 bg-antique-gold/10 px-3 py-0.5 text-[11px] font-medium text-antique-gold">
                  {article.category}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-ivory-white transition-colors group-hover:text-antique-gold">
                  {article.title}
                </h3>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-muted-sage">
                  <span>{article.date}</span>
                  <ArrowUpRight className="h-4 w-4 text-antique-gold" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
