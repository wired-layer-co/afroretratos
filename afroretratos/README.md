# AfroRetratos static website

The public site is a static Next.js export for `https://afroretratos.wired.rs`. It does not connect to a database, Redis, an administrative backend, or a feed. Existing server routes are retained in `legacy-app/` for reference only and are not part of the exported site. Legacy Docker, deployment, database and security-watch files elsewhere in this repository are historical; do not execute them for this site.

The event descriptions, dates, and photographs were exported once from the production database on 2026-12-01 and are frozen into `content/events.json` and `public/eventos/`. They are a content snapshot, not a live schedule: status is derived from the date at build time, so rebuilding later can move an event to "Aconteceu". The anonymous feed, reports, admin panel, and their data were not imported. Updating content requires editing the snapshot and rebuilding the static export. The institutional manifesto and some visual assets may still be provisional.

## Checks

Use Bun 1.4.0. From this directory:

```sh
bun install --frozen-lockfile
bun run typecheck
bun run lint
bun test
bun run build
bun run verify:export
```

The build produces `out/`, including `CNAME`, `.nojekyll`, static event pages, a sitemap, and a 404 page. No application secrets or production database access are needed. Google fonts are downloaded at build time by `next/font/google`.

## Publishing, only after separate approval

The workflow runs checks for pull requests and manual dispatches on `instabox-medium`. It never deploys on push. A manual dispatch on `main` with `publish: true` uploads and deploys the static artifact to the `github-pages` environment; a dispatch with the default `false` performs checks only. Enabling Pages with GitHub Actions as the source, verifying runner access, configuring the custom domain and DNS, and enforcing HTTPS require separate authorization and verification. The included `CNAME` states the intended domain; it does not configure DNS or activate Pages.

Before any cutover, review backups, ownership and retention of existing production data and media, confirm the DNS/TLS plan and rollback, and verify static links and security headers. GitHub Pages does not apply the former Next.js runtime security headers; arrange any required headers at the approved edge. The static site has no feed, admin, image API, live calendar endpoint or server-side redirects. Old URLs can return 404. Keep the current service running until an independently authorized cutover is verified.

The previous application README is retained in `legacy-app/README.md` for historical reference; it is not a current operating guide.
