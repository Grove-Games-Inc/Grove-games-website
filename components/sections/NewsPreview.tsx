import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { newsArticles } from "@/data/news";

export function NewsPreview() {
  return (
    <section
      aria-labelledby="news-preview-heading"
      className="relative border-t border-white/10 bg-[#041419] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-eyebrow">NEWS &amp; UPDATES</p>
            <h2
              id="news-preview-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5E6CF] sm:text-4xl"
            >
              Stories from the Grove
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#8C9D9B] sm:text-base">
              Development stories, game updates, and what&apos;s next at Grove
              Games.
            </p>
          </div>

          <Link
            href="/news"
            className="group inline-flex items-center gap-2 rounded-md border border-[#465A55] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
          >
            <span>All Updates</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {newsArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/news/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#465A55]/70 bg-[#0D282E]/75 transition-colors duration-200 hover:border-[#FFB547]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="inline-block w-fit rounded-md border border-[#FFB547]/40 bg-[#FFB547]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#FFB547]">
                  {article.category}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#F5E6CF] transition-colors group-hover:text-[#FFB547]">
                  {article.title}
                </h3>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-[#8C9D9B]">
                  <span>{article.date}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FFB547]" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
