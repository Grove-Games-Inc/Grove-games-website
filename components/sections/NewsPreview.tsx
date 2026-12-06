import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { newsArticles } from "@/data/news";

/**
 * Asymmetric Editorial Dispatch spread inspired by Supergiant & Housemarque:
 * lead story spans wider left spotlight column, paired with stacked compact
 * dispatches on the right separated by quiet hairline dividers.
 */
export function NewsPreview() {
  const [leadArticle, ...secondaryArticles] = newsArticles;

  return (
    <section
      aria-labelledby="news-preview-heading"
      className="relative border-t border-white/10 bg-[#041419] bg-studio-lattice py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-eyebrow">04 &middot; News &amp; Dispatches</p>
              <h2
                id="news-preview-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl"
              >
                Stories from{" "}
                <span className="font-serif-editorial font-normal italic text-[#FFB547]">
                  the Grove
                </span>
              </h2>
            </div>

            <Link
              href="/news"
              className="group inline-flex items-center gap-2 border-b border-[#465A55] pb-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
            >
              <span>All Dispatches</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Featured Lead Story (7 cols) */}
          {leadArticle && (
            <Reveal className="lg:col-span-7">
              <Link
                href={`/news/${leadArticle.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/15 bg-[#061B22] transition-colors duration-200 hover:border-[#FFB547]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={leadArticle.coverImage}
                    alt={leadArticle.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061B22] via-[#061B22]/15 to-transparent"
                  />
                  <span className="absolute top-4 left-4 rounded-sm border border-[#FFB547]/50 bg-[#041419]/85 px-2.5 py-1 font-mono-code text-[10px] font-medium tracking-[0.14em] uppercase text-[#FFB547]">
                    {leadArticle.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-3 font-mono-code text-[11px] text-[#8C9D9B]">
                      <span>{leadArticle.date}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{leadArticle.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#F5E6CF] transition-colors group-hover:text-[#FFB547] sm:text-3xl">
                      {leadArticle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#C6CECA] sm:text-base">
                      {leadArticle.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFB547]">
                    <span>Read Dispatch</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Right Stacked Secondary Stories (5 cols) */}
          <div className="flex flex-col divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-5">
            {secondaryArticles.map((article, idx) => (
              <Reveal key={article.slug} delayMs={(idx + 1) * 90} className="flex-1">
                <Link
                  href={`/news/${article.slug}`}
                  className="group flex h-full flex-col justify-between gap-5 py-6 transition-colors first:pt-2 last:pb-2 sm:flex-row sm:items-center lg:px-3 lg:py-6 lg:hover:bg-[#0D282E]/40"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-md border border-white/15 sm:w-44">
                    <Image
                      src={article.coverImage}
                      alt={article.coverAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 176px"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 font-mono-code text-[10px] tracking-[0.12em] uppercase">
                        <span className="text-[#FFB547]">{article.category}</span>
                        <span className="text-white/25" aria-hidden="true">
                          &middot;
                        </span>
                        <span className="text-[#8C9D9B]">{article.date}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#F5E6CF] transition-colors group-hover:text-[#FFB547]">
                        {article.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#8C9D9B]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-3 inline-flex items-center gap-1.5 font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#C6CECA] group-hover:text-[#FFB547]">
                      <span>{article.readTime}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
