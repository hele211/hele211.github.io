# Architecture

## Stack

Static Vite + React 19 + Tailwind 4 + wouter site (no server, no database). `pnpm dev:static` generates the blog module, then runs Vite on port 3000; `pnpm build:static` builds `dist/public` and prerenders HTML for `/`, `/building`, each case study, `/blog`, each post, and `/404` via `scripts/prerender.tsx`. Content lives in `client/src/data/profile.ts`, `client/src/data/projects.ts`, and `content/blog/*.md`. Output is a plain static site, ready for later GitHub Pages-style hosting.

## Structure

- `client/src/components/portfolio/Layout.tsx` — Header (Building · Blog · Get in touch), ContactSection, SiteFooter, CVLink, ExternalLink.
- `client/src/components/portfolio/ProjectEntries.tsx` — shared text list of building projects.
- `client/src/components/portfolio/Reveal.tsx` — one-shot fade-up on scroll (disabled without JS and for reduced motion).
- `client/src/components/portfolio/ProjectVisual.tsx` — project cover: real repo photo, or a quiet typographic cover for cRICKnote.
- `client/src/pages/Home.tsx` — text-only reading column: intro → Research → Building → Papers → Contact.
- `client/src/pages/Building.tsx` — `/building` index (text list with tags).
- `client/src/pages/Blog.tsx`, `BlogPost.tsx` — post list and post pages.
- `client/src/pages/Project.tsx` — `/building/:slug` case study with sticky facts column and narrative.
- `scripts/blog-lib.ts` — parses frontmatter, collects posts newest first, writes `client/src/generated/posts.ts` (committed). `scripts/generate-blog.ts` runs before preview/build; a Vite plugin regenerates on Markdown changes in Preview.
- `client/src/lib/markdown.tsx` — dependency-free Markdown → React renderer (no raw HTML injection).
- `client/src/index.css` — design tokens and the portfolio stylesheet (Tailwind theme retained for UI kit components).

## Design — "Lab notebook minimal"

Chosen direction (refining the existing site rather than replacing it, per the owner's request for minimalism without losing beauty):

- **Design Movement**: Swiss editorial minimalism with a literary touch — think a printed scientific monograph, not a dashboard.
- **Core Principles**: one idea per screen; typography carries the hierarchy; one image, one accent colour, one serif accent; quiet honesty (labels stay, decoration goes).
- **Color Philosophy**: warm paper (#faf9f5) like a lab-notebook page; deep green-ink text (#1d2621); forest green (#315b4c) used only for accents, links and the wordmark period; hairline rules (#e4e3da) instead of boxes and bands.
- **Layout Paradigm**: single-column editorial flow. Full-width hero (text left, one image right). Work is the widest section (three-column index). Research, About and Publications use a two-column grid: sticky label + heading on the left, content on the right. Contact closes with a large email link.
- **Signature Elements**: the lowercase "le he." wordmark with a green period; DM Serif Display italic phrases inside headlines; hairline section rules with generous whitespace.
- **Interaction Philosophy**: quiet and confident — links underline softly, arrows nudge 2px, images settle with a slight zoom.
- **Animation**: hero fades up once on load (600ms, 80ms stagger); sections fade up 14px once when entering the viewport (700ms, ease-out); no looping motion; all motion disabled under `prefers-reduced-motion`.
- **Typography System**: DM Sans (400/500/600) for body and headings; DM Serif Display italic for accent phrases. Hero ~clamp(44px, 5.6vw, 84px), tight tracking; section h2 ~clamp(30px, 3.2vw, 44px); body 16px/1.65; labels 12px uppercase, 0.14em tracking, muted.
- **Brand Essence**: The personal site of a scientist who builds the tools science needs — for collaborators and AI-for-science teams who value substance. Calm, curious, precise.
- **Brand Voice**: plain, warm, precise. e.g. "I study how the immune system shapes the brain — and build the tools that help science move forward." / "Open to roles in AI for science, biological data generation, and lab automation."
- **Wordmark & Logo**: "le he." lowercase DM Sans 600 with a forest-green full stop (existing wordmark, kept; the tiny "PhD" superscript is removed).
- **Signature Brand Color**: Forest green #315b4c.
