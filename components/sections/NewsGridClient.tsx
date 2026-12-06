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
      {/* Filter Controls (consistent rounded-md studio control radius) */}
      <div
        role="tablist"
        aria-label="Filter news by category"
        className="flex flex-wrap items-center gap-2"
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
              className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                isActive
                  ? "bg-[#FFB547] text-[#061B22]"
                  : "border border-[#465A55] bg-[#061B22]/75 text-[#C6CECA] hover:border-[#FFB547]/70 hover:text-[#F5E6CF]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 3-Column Article Cards — quiet borders, no card-lift or blur */}
      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.map((article) => (
          <Link
            key={article.slug}
            href={`/news/${article.slug}`}
            data-cursor-label="Read"
            className="cursor-target group relative flex flex-col overflow-hidden rounded-lg border border-[#465A55]/70 bg-[#0D282E]/85 transition-colors duration-200 hover:border-[#FFB547]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={article.coverImage}
                alt={article.coverAlt}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D282E] via-transparent to-transparent"
              />
            </div>

            <div className="flex flex-1 flex-col p-5 pt-2">
              <div>
                <span className="inline-block rounded-md border border-[#FFB547]/40 bg-[#FFB547]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#FFB547]">
                  {article.category}
                </span>
              </div>

              <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[#F5E6CF] transition-colors group-hover:text-[#FFB547]">
                {article.title}
              </h2>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-[#8C9D9B]">
                <span>{article.date}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#FFB547]"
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
