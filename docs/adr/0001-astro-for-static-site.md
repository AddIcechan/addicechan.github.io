# Use Astro as the static site generator

The site needs three structurally distinct content types (blog posts, Works, per-Work legal documents), and the previous Hexo-generated output was replaced with a blank repo. We considered Jekyll (GitHub Pages' zero-config native option) but chose Astro instead: its Content Collections give each content type a typed schema, catching structural mistakes (e.g. a Work missing a store link) at build time rather than silently rendering broken pages. The trade-off is an extra GitHub Actions build step instead of GitHub Pages' native Jekyll processing.
