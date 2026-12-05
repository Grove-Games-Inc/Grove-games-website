
# GROVE GAMES — Project Instructions

## 1. Project Identity

- Brand: Grove Games
- Tagline: Worlds grow from roots.
- Type: Independent Indian game development studio.
- Identity: Modern, cinematic, premium and culturally rooted.
- Objective: Build a world-class gaming studio website.
- Audience: Indian and international gaming communities.

## 2. Source of Truth

Follow this priority order:

1. Latest explicit user instructions.
2. reference.jpg — primary visual reference.
3. CLAUDE.md — persistent project instructions.
4. Relevant project documentation.
5. Existing implementation conventions.

Documentation:

- requirements.md — functional requirements.
- design.md — visual specifications.
- tasks.md — implementation progress.
- product.md — product vision.
- tech.md — technical decisions.
- structure.md — project architecture.

Read documentation only when relevant to the current task.
Do not repeatedly read every document.

## 3. Visual Direction

Reproduce reference.jpg as closely as possible.
Do not reinterpret the reference into a generic website.

The website must feel:

- Cinematic.
- Immersive.
- Atmospheric.
- Premium.
- Sophisticated.
- Nature-inspired.
- Authentically Indian where appropriate.

Indian heritage should appear through storytelling,
artwork, architecture and game worlds without
overwhelming the modern visual identity.

### Primary Website Colours

- Forest Black: #0B130D
- Deep Grove: #18271A
- Antique Gold: #E4BE70
- Ivory White: #F5F3EB
- Muted Sage: #92998C

### Secondary Heritage Colours

Use selectively for game-specific identities.

- Forest Green: #214B3D
- Sindoor Red: #922E24
- Marigold: #E3A52E
- Heritage Ivory: #F4E5C6
- Indigo: #242B3D

### Typography

- Clean contemporary sans-serif.
- Bold display headings.
- Widely spaced uppercase navigation.
- Strong visual hierarchy.
- Consistent typography across all pages.

### Avoid

- Generic SaaS templates.
- Excessive rounded cards.
- Purple or neon gradients.
- Glassmorphism.
- Excessive shadows.
- Unnecessary decorative elements.
- Emoji-based interface icons.
- Excessive animations.
- Unrequested design changes.

## 4. Homepage Specification

### Header

- Transparent navigation over hero artwork.
- GROVE GAMES wordmark on the left.
- HOME, GAMES, ABOUT, CAREERS, NEWS.
- Outlined CONTACT button.
- Subtle gold active-navigation underline.
- Responsive mobile navigation.

### Hero

- Match reference.jpg composition.
- Full-width cinematic environment.
- Left-aligned typography.
- Floating fantasy world on the right.
- Illuminated golden roots.
- Dark forest foreground.
- Atmospheric lighting.

Hero content:

GROVE
GAMES

Worlds grow from roots.

Primary CTA: OUR GAMES
Secondary CTA: ABOUT US

Include a subtle downward scroll indicator.

Use:
public/images/hero-world.webp

The artwork must contain no embedded website text,
navigation, logos or buttons.

Never use the complete reference screenshot as
the actual website background.

All interface elements must be real HTML.

If the required artwork is missing, report it.
Do not silently substitute unrelated stock imagery.

### Studio Introduction

Eyebrow:
THE STUDIO

Heading:
A CREATIVE GROVE FOR NEW WORLDS

Description:
Grove Games is an independent game studio crafting
original game worlds — immersive, playful, and
built to last.

Studio pillars:

- ORIGINAL IP
- RICH WORLDS
- LASTING EXPERIENCES

Use restrained gold outline icons and an editorial
horizontal layout matching the reference.

## 5. Technology Stack

Preferred stack:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Lucide React
- CSS animations
- Motion, only when necessary
- Vercel

Preserve compatible existing dependencies.

Use Server Components by default.
Use Client Components only when interaction requires them.

Do not introduce without a documented requirement:

- Three.js
- WebGL
- Databases
- Authentication
- CMS
- Redux
- External APIs
- Additional backend services
- Heavy animation libraries

Use local typed data for the initial game catalogue.

## 6. Artwork and Assets

Visual quality is primarily driven by artwork.

- Use high-quality cinematic assets.
- Prefer WebP or AVIF for photographs and artwork.
- Use SVG for icons and simple ornaments.
- Optimise images before production.
- Preserve image aspect ratios.
- Prevent layout shifts.
- Lazy-load below-the-fold imagery.
- Prioritise loading the hero artwork.

Do not attempt to recreate complex fantasy artwork
using CSS, SVG primitives or real-time 3D.

Do not fabricate game screenshots or released titles.

## 7. Project Structure

Follow structure.md when available.

Preferred structure:

app/
  page.tsx
  layout.tsx
  globals.css
  games/
  about/
  careers/
  news/
  contact/

components/
  layout/
  sections/
  ui/

data/
  games.ts

lib/

public/
  images/
  icons/
  fonts/

Keep components focused and reusable.
Do not create unnecessary abstraction layers.

## 8. Development Workflow

Before implementation:

1. Read tasks.md.
2. Identify the first incomplete task.
3. Inspect only relevant files.
4. Check existing components and dependencies.
5. Implement the smallest complete solution.

During implementation:

- Preserve working functionality.
- Reuse existing components.
- Prefer targeted edits over full-file rewrites.
- Avoid unrelated refactoring.
- Follow existing naming conventions.
- Do not expand scope without approval.
- Do not overwrite unrelated user changes.

After implementation:

1. Validate affected functionality.
2. Run relevant checks.
3. Update tasks.md.
4. Report results briefly.
5. Stop at the current phase boundary.

Do not automatically begin another phase.

## 9. Token and Credit Efficiency

These rules are mandatory:

- Do not repeat project documentation in responses.
- Do not repeatedly scan the entire repository.
- Do not read node_modules or generated build files.
- Use targeted searches and file reads.
- Read only relevant documentation sections.
- Avoid unnecessary planning for simple tasks.
- Do not generate multiple alternative implementations.
- Do not rewrite working components unnecessarily.
- Do not install packages without a clear need.
- Avoid repeated full production builds after minor edits.
- Run targeted checks during development.
- Run full validation at phase milestones.
- Avoid repeated attempts using the same failed approach.
- Keep explanations and summaries concise.
- Ask questions only when genuinely blocked.

Never sacrifice correctness, accessibility or
visual quality merely to reduce token usage.

## 10. Visual Quality Assurance

When browser tools are available:

- Compare against reference.jpg.
- Use 1536 x 864 as the reference desktop viewport.
- Check hero composition and artwork positioning.
- Check navigation alignment.
- Check typography size and letter spacing.
- Check button dimensions and placement.
- Check studio section proportions.
- Check colour accuracy and contrast.

Also validate:

- 1440px desktop.
- 1024px tablet landscape.
- 768px tablet.
- 390px mobile.

Mobile layouts may adapt the composition while
preserving the reference's visual identity.

Do not claim visual verification if browser tools
or screenshots are unavailable.

## 11. Animation Rules

Animations must be subtle and intentional.

Allowed:

- Gentle fade-ins.
- Atmospheric particles.
- Restrained parallax.
- Button hover transitions.
- Smooth navigation transitions.
- Subtle scroll indicators.

Avoid:

- Continuous expensive rendering.
- Excessive scroll hijacking.
- Unnecessary canvas effects.
- Distracting text animations.
- Blocking introductory animations.

Respect prefers-reduced-motion.

## 12. Accessibility and Performance

- Use semantic HTML.
- Ensure keyboard navigation.
- Provide visible focus states.
- Maintain readable colour contrast.
- Provide appropriate image alt text.
- Prevent horizontal overflow.
- Optimise Core Web Vitals.
- Minimise client-side JavaScript.
- Avoid unnecessary network requests.
- Include SEO metadata and social sharing metadata.

## 13. Content Integrity

Grove Games is an emerging independent studio.

Never fabricate:

- Released games.
- Player counts.
- Awards.
- Reviews.
- Partnerships.
- Employees.
- Investors.
- Revenue.
- Studio achievements.
- Job openings.

Unconfirmed game concepts must be labelled accordingly.

Do not publish fake contact information or links.

## 14. Implementation Phases

Phase 1: Project foundation and design tokens.
Phase 2: Header, hero and studio introduction.
Phase 3: Reference matching and responsive polish.
Phase 4: Game catalogue and supporting pages.
Phase 5: Accessibility, motion and optimisation.
Phase 6: Production validation and deployment.

Follow tasks.md for detailed progress.

## 15. Definition of Done

A task is complete when:

- Requirements are satisfied.
- Visual direction is preserved.
- Relevant functionality works.
- Responsive behaviour is verified where possible.
- No known errors are introduced.
- Relevant checks pass.
- Task status is updated.

## 16. Response Format

Keep completion responses under 150 words when practical.

Report only:

- Completed tasks.
- Important files changed.
- Validation results.
- Blockers, if any.
- Next pending task.

Do not provide lengthy tutorials unless requested.

## Core Principle

Build Grove Games with the visual craftsmanship
of a premium game studio, the authenticity of
Indian storytelling and the engineering simplicity
of a maintainable modern website.

Quality over quantity.
Precision over unnecessary complexity.
Worlds grow from roots.
