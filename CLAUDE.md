# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install` — install dependencies
- `npm run dev` — local Astro dev server
- `npm run check` — Astro + TypeScript diagnostics (`astro check`)
- `npm run build` — runs `astro check` then builds the static site to `dist/`
- `npm run preview` — serve the production build locally
- `git diff --check` — detect whitespace errors before committing

No test framework is configured yet.

## Required reading before content/schema changes

- `CONTEXT.md` — canonical domain language (App vs Work, Privacy Policy, Terms of Use, Post, Category). Read before naming anything or touching `src/content.config.ts`.
- `docs/PRD.md` and `docs/adr/*` — architecture decisions. Notably:
  - ADR 0002: **App** vs **Work** are deliberately split — every App (published or not) owns exactly one Privacy Policy and one Terms of Use; **Work** is the publish-gated subset shown on the homepage. Don't collapse these back into one concept.
  - ADR 0003: Legal docs are bilingual with English required, Chinese optional. `/<app-slug>/privacy/zh` and `/<app-slug>/terms/zh` fall back to serving the English body (not a 404) when Chinese is missing — this is intentional, not a bug.

## Architecture

Astro static site (`output: "static"`), deployed to GitHub Pages via `.github/workflows/deploy.yml` (GitHub Actions build/deploy, triggered on push to `master` — not the legacy Jekyll pipeline).

**Content model** (`src/content.config.ts`, Zod-validated Content Collections):
- `apps` — every App ever built (slug, name). Owns legal docs regardless of publish status.
- `works` — the publish-gated subset shown on the homepage. `appSlug` links back to an `apps` entry. Schema enforces via `superRefine` that every declared `platform` has a matching `storeLinks` entry — a Work missing a store link fails the build, not silently renders broken.
- `legal` — Privacy Policy / Terms of Use bodies, keyed by `appSlug` + `locale` (`en`/`zh`) + `kind` (`privacy`/`terms`). English is required per App; Chinese is optional.
- `posts` — blog posts, each with exactly one free-text `category` (open set, no separate Category collection — see `categorySlug()` in `src/lib/content.ts` for how a category name becomes its `/categories/<slug>` URL segment).

**Route ↔ content mapping** (`src/pages/`):
- `[appSlug]/privacy/index.astro` and `[appSlug]/terms/index.astro` — English legal pages; `getStaticPaths` throws a build error if the English document is missing for an App.
- `[appSlug]/privacy/zh.astro` and `[appSlug]/terms/zh.astro` — Chinese legal pages; look up the Chinese doc, fall back to the English `CollectionEntry` and pass `isFallback` to `LegalDocument` layout when absent (per ADR 0003).
- `posts/index.astro`, `posts/[id].astro`, `categories/[category].astro` — post archive, individual post, and category filter.
- `index.astro` — homepage: Works section + recent Posts.

When adding a new App: create an `apps/*.json` entry, then at minimum an English `legal/*.md` entry for both `privacy` and `terms` kinds before the site will build — the privacy/terms page loaders throw if the English doc is missing.
