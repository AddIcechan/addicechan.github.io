# Repository Guidelines

## Project Structure & Module Organization

This is an Astro-based personal site. `src/pages/` defines routes, `src/layouts/` and `src/components/` hold shared UI, `src/content/` stores typed Apps, Works, Posts, and legal documents, and `public/` contains static assets. `CONTEXT.md` defines canonical domain language; consult it before naming content types or routes. Product requirements and architecture decisions live in `docs/PRD.md` and `docs/adr/`.

Keep automated checks under `tests/` or beside source files as `*.test.ts`. Do not reintroduce the retired Hexo-generated site or migrate legacy posts.

## Build, Test, and Development Commands

Install dependencies with `npm install`, then use:

- `npm run dev` — starts the local Astro development server.
- `npm run check` — runs Astro and TypeScript diagnostics.
- `npm run build` — validates the project and builds the static site to `dist/`.
- `npm run preview` — serves the production build locally.
- `git diff --check` — detects whitespace errors before committing.

## Coding Style & Naming Conventions

Use two-space indentation in Markdown, JSON, YAML, TypeScript, and Astro files. Prefer clear, typed data models and validate content at build time. Use `kebab-case` for routes and content slugs, `PascalCase` for Astro/UI components, and `camelCase` for TypeScript values. Preserve the domain distinctions in `CONTEXT.md`: an **App** may be unpublished, while a **Work** is a shipped App shown on the homepage.

Name ADRs `NNNN-short-decision.md`; keep headings descriptive and links relative.

## Testing Guidelines

No automated test framework or coverage threshold is configured yet. For documentation changes, verify relative links, route examples, and consistency with the PRD and ADRs. Future implementation tests should cover content-schema validation, bilingual legal-document fallback, route generation, and the rule that only shipped Works appear on the homepage.

## Commit & Pull Request Guidelines

Recent history uses short imperative subjects with prefixes such as `chore:`; older `Site updated:` commits are legacy-generated history. Prefer Conventional Commit-style messages, for example `docs: clarify legal route fallback` or `feat: add Work content schema`.

Pull requests should include a concise summary, affected routes or content types, verification performed, and links to relevant ADRs or issues. Add screenshots for visible UI changes and call out any change to the canonical terminology or content model.
