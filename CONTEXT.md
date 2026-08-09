# Personal Site

ABen's personal homepage: publishes blog posts, showcases self-made apps, and hosts privacy policy pages for those apps.

## Language

**App**:
Any application ABen has built, published or not. Has a unique slug (used in its URL namespace) and owns exactly one Privacy Policy and one Terms of Use, regardless of publish status — these exist independently of whether the App is ever shown on the homepage.
_Avoid_: Work — Work is a narrower, publish-gated subset of App (see below).

**Work**:
An App that has shipped to a public store (App Store, Google Play, etc.). Has a name, summary, platform(s), store link(s) keyed by platform, and screenshots, and appears in the homepage's Works section. Exactly one Work per App — an App shipping to multiple stores (e.g. App Store and Google Play) is still one Work with multiple platform entries, not one Work per store. An App that hasn't published yet is not a Work and does not appear there, even though it may already have a Privacy Policy / Terms of Use page.
_Avoid_: Product, project, portfolio item, App (Work is the display-facing subset, not every App).

**Privacy Policy**:
A legal document scoped to one App (published or not), describing what data that specific App collects. Lives at `/<app-slug>/privacy`. Available in both Chinese and English (the only bilingual content type on the site).
_Avoid_: A single site-wide privacy policy covering all Apps — each App gets its own, since data collection differs per app.

**Terms of Use**:
A legal document scoped to one App (published or not), stating the terms under which users may use that specific App. Lives at `/<app-slug>/terms`. Available in both Chinese and English, like Privacy Policy.
_Avoid_: User Agreement, EULA — EULA implies installed/desktop software licensing, which doesn't fit mobile apps.

**Post**:
A blog article, written from scratch (old Hexo content is not migrated). Belongs to exactly one Category.
_Avoid_: Article, entry.

**Category**:
A single technical grouping a Post belongs to (e.g. iOS, Swift, Others). An open set — new Categories are created ad hoc when writing a Post, not pre-registered. Each Post has exactly one Category, not many.
_Avoid_: Tag — Tag implies a Post can carry multiple, which this model deliberately avoids.
