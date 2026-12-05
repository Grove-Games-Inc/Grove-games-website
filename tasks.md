# GROVE GAMES — Implementation Tasks

Follow `CLAUDE.md` and `reference.jpg`. Complete one phase at a time, validate, update this file, and stop at the phase boundary.

---

## Phase 1: Project Foundation and Design Tokens

- [x] Preserve `reference.jpg` and uploaded studio world artwork (`public/images/world-diorama.jpg`)
- [x] Initialize Next.js App Router, React, TypeScript, Tailwind CSS v4, ESLint, and Lucide React
- [x] Configure `next.config.ts` (AVIF/WebP image optimization), `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, and `.gitignore`
- [x] Define primary, reference-matched, and secondary Indian heritage colour tokens, typography scale, motion tokens, and accessibility defaults in `app/globals.css` and `lib/tokens.ts`
- [x] Establish base project structure (`app/`, `components/layout/`, `components/sections/`, `components/ui/`, `data/games.ts`, `lib/site.ts`, `public/images/`, `public/icons/`, `public/fonts/`)
- [x] Configure root layout (`app/layout.tsx`) with SEO/OpenGraph metadata, viewport theme colour, skip-to-content link, and minimal foundation `app/page.tsx`
- [x] Validate Phase 1 (`npm run typecheck`, `npm run lint`, `npm run build`)

---

## Phase 2: Header, Hero and Studio Introduction

- [x] Build transparent Header (`components/layout/Header.tsx`) matching `reference.jpg` (`GROVE GAMES` wordmark, uppercase nav links, active gold underline, outlined `GET IN TOUCH` pill CTA, responsive mobile menu)
- [x] Prepare and optimize hero world artwork (`public/images/hero-world.webp` — clean artwork with no embedded UI/text; note whether clean 5-island hero artwork matching `reference.jpg` is provided or if `world-diorama.jpg` is used)
- [x] Build cinematic Hero section (`components/sections/Hero.tsx`) matching `reference.jpg` composition, display typography (`Worlds Growing from the Ground.` + organic moss underline), subcopy, CTAs, and downward scroll indicator
- [x] Build Studio Introduction section (`components/sections/StudioIntro.tsx`) with `THE STUDIO`, `A CREATIVE GROVE FOR NEW WORLDS`, description, and 3 editorial pillars (`ORIGINAL IP`, `RICH WORLDS`, `LASTING EXPERIENCES`) with restrained gold Lucide outline icons
- [x] Build minimal Footer (`components/layout/Footer.tsx`)
- [x] Validate Phase 2 (typecheck, lint, build)

---

## Phase 3: Reference Matching and Responsive Polish

- [ ] Visually compare homepage against `reference.jpg` at `1536x864` reference desktop viewport (blocked: Chrome DevTools remote debugging unavailable)
- [x] Fine-tune hero proportions, artwork framing, typography scale/tracking, button sizing, and colour contrast
- [x] Verify responsive layouts across `1440px`, `1024px`, `768px`, and `390px` mobile viewports with zero horizontal overflow (code/layout geometry verified; live browser capture pending Chrome DevTools)
- [x] Validate Phase 3 (`npm run typecheck`, `npm run lint`, `npm run build`)

---

## Phase 4: Game Catalogue and Supporting Pages

- [x] Populate `data/games.ts` with accurately labelled studio concepts (no fabricated releases, metrics, awards, or openings)
- [x] Build `/games`, `/about`, `/careers`, `/news`, and `/contact` routes (`app/games/`, `app/about/`, `app/careers/`, `app/news/`, `app/contact/`)
- [x] Ensure consistent header/footer navigation, active states, and per-page metadata
- [x] Validate Phase 4 (`npm run typecheck`, `npm run lint`, `npm run build`)

---

## Phase 5: Accessibility, Motion and Optimisation

- [x] Audit semantic landmarks, keyboard navigation, focus states, ARIA attributes, and WCAG contrast
- [x] Refine subtle CSS animations and verify `prefers-reduced-motion` behaviour
- [x] Audit image priority/lazy-loading, Core Web Vitals, and minimal client JS
- [x] Validate Phase 5 (`npm run typecheck`, `npm run lint`, `npm run build`)

---

## Phase 6: Production Validation and Deployment

- [ ] Run full production build, lint, typecheck, and final visual QA across desktop and mobile
- [ ] Verify SEO metadata, social sharing tags, and deployment readiness for Vercel
- [ ] Final sign-off
