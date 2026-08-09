# PRD: Personal Site Rebuild

## Summary

Rebuild ABen's personal homepage on Astro (per [ADR 0001](./adr/0001-astro-for-static-site.md)), replacing the retired Hexo-generated site. The site publishes blog posts, showcases shipped apps ("Works"), and hosts per-app Privacy Policy / Terms of Use pages — including for apps that haven't shipped yet (per [ADR 0002](./adr/0002-app-vs-work-split.md)).

## Goals

- Give every App (shipped or not) a working `/<app-slug>/privacy` and `/<app-slug>/terms` page, bilingual (Chinese/English), so App Store / Play Store submissions are never blocked on missing legal-doc URLs.
- Show a "Works" section on the homepage listing only Apps that have shipped, each with name, summary, platform(s), store link(s), and screenshots.
- Publish blog Posts, each filed under exactly one Category, with old Hexo content **not** migrated (fresh start).
- Catch structural content mistakes (e.g. a Work missing a store link) at build time via typed Content Collections, not silently at runtime.

## Non-goals

- Migrating old Hexo posts/content, or redirecting old Hexo post URLs — they 404 under the new site.
- Comments, search, or any dynamic/server-side functionality (static site).
- Analytics, SEO tooling, or i18n beyond the bilingual Privacy/Terms pages.
- CMS or non-technical authoring flow — content is authored as files in the repo.

## Content model

See [CONTEXT.md](../CONTEXT.md) for canonical definitions. Summary:

| Type | Key fields | Notes |
|---|---|---|
| App | slug, name | Every App owns exactly one Privacy Policy and one Terms of Use, regardless of publish status |
| Work | name, summary, platform(s), store link(s) keyed by platform, screenshots (min 1, no aspect ratio constraint) | The publish-gated subset of Apps shown on the homepage; exactly one Work per App even across multiple stores |
| Privacy Policy | app slug, locale (zh/en), body | Lives at `/<app-slug>/privacy`. English required; Chinese optional, falls back to English if absent ([ADR 0003](./adr/0003-locale-fallback-for-legal-docs.md)) |
| Terms of Use | app slug, locale (zh/en), body | Lives at `/<app-slug>/terms`. English required; Chinese optional, falls back to English if absent ([ADR 0003](./adr/0003-locale-fallback-for-legal-docs.md)) |
| Post | title, category, body | Belongs to exactly one Category. No draft state — committing to the published branch is publishing; work-in-progress Posts stay on a feature branch |
| Category | name | Open set, created ad hoc. URL segment is an auto-slugified form of the name (e.g. "Swift UI" → `swift-ui`); name itself stays human-readable |

## Routes (draft)

- `/` — homepage: Works section + 5 most recent Posts
- `/<app-slug>/privacy` — Privacy Policy, English (default, unmarked)
- `/<app-slug>/privacy/zh` — Privacy Policy, Chinese
- `/<app-slug>/terms` — Terms of Use, English (default, unmarked)
- `/<app-slug>/terms/zh` — Terms of Use, Chinese
- `/posts` — full Post archive, unpaginated
- `/posts/<slug>` — individual Post
- `/categories/<category>` — Posts filtered by Category

## Deploy

GitHub Pages, served from the `AddIcechan/addicechan.github.io` repo. Pages is currently configured as `build_type: legacy` (deploy from `master` branch root, Jekyll-native pipeline) — this must be switched to `build_type: workflow` (GitHub Actions deployment) so a workflow can build the Astro site and publish its output, per ADR 0001.

## Open questions

None outstanding.
