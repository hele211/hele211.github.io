# lehe211.github.io

Personal website of Le He, PhD: scientist at the Francis Crick Institute, London.

A static, text-only site with three parts:

- **Home**: a single page with intro, research, Building, Papers and Blog.
- **Building** (`/building`): case studies for LNP instrumentation, cRICKnote and autoScale.
- **Blog** (`/blog`): notes written as Markdown files.

Built with Vite, React, Tailwind CSS and wouter. Every route is prerendered to plain HTML in `dist/public`.

## Writing a blog post

Add a Markdown file to `content/blog/`, for example `content/blog/my-post.md` with front matter:

```markdown
---
title: My post title
date: 2027-01-15
---

Your text here.
```

The post list is generated from that folder by `pnpm blog` (run automatically before dev and build).

## Local development

```bash
pnpm install
pnpm dev:static   # http://localhost:3000
```

## Checks

```bash
pnpm check        # TypeScript
pnpm test         # Vitest
pnpm build:static # production build into dist/public
```

## Deployment

Pushes to `main` run `.github/workflows/pages.yml`, which tests, builds and deploys `dist/public` to GitHub Pages at <https://hele211.github.io>.

Files in `client/public/files/` (CV and project images) are served from `/files/`.
