"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  newsArticles,
  newsCategories,
  type NewsCategory,
} from "@/data/news";

export function NewsGridClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | NewsCategory
  >("All");

  const filteredArticles =
    selectedCategory === "All"
      ? newsArticles
      : newsArticles.filter((a) => a.category === selectedCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter news by category"
        className="flex flex-wrap items-center gap-2.5"
      >
        {newsCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-antique-gold text-[#06181F] shadow-md shadow-black/25"
                  : "border border-white/25 bg-[#06181F]/65 text-ivory-white/85 backdrop-blur-sm hover:border-antique-gold/65 hover:text-ivory-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 3-Column Article Cards matching Screen 6 */}
      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.map((article) => (
          <Link
            key={article.slug}
            href={`/news/${article.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#081C22]/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-antique-gold/75 hover:shadow-xl hover:shadow-black/50"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={article.coverImage}
                alt={article.coverAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center saturate-[1.08] transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#081C22] via-transparent to-transparent"
              />
            </div>

            <div className="flex flex-1 flex-col p-5 pt-2">
              <div>
                <span className="inline-block rounded-full border border-antique-gold/45 bg-antique-gold/10 px-3 py-0.5 text-[11px] font-medium text-antique-gold">
                  {article.category}
                </span>
              </div>

              <h2 className="mt-3 font-display text-xl font-bold leading-snug text-ivory-white transition-colors group-hover:text-antique-gold">
                {article.title}
              </h2>

              <div className="mt-5 flex items-center justify-between pt-2 text-xs text-ivory-white/70">
                <span>{article.date}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-antique-gold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
