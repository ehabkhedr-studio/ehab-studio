# AGENTS.md — Ehab Khedr Studio (`ehabkhedr.studio`)

Standalone studio showcase website for **Ehab Khedr Studio** (*Built like software. Cut like film.*), hosted on Cloudflare Workers Static Assets (`./public`).

## Architecture & Scope

- **Static Assets (`./public`):** `index.html`, `styles.css`, `app.js`, `404.html`, `robots.txt`, `sitemap.xml`, `logo.svg`, `favicon.svg`, `og-image.png`, and Contra cover assets under `public/assets/contra/`.
- **Deployment:** Cloudflare Workers Static Assets via `wrangler.toml` (`ehabkhedr.studio` custom domain).
- **Brand Isolation:** Keep `ehabkhedr.studio` strictly scoped to **Ehab Khedr Studio** commercial creative packs, live Chroma Awards S2 productions, playable builds, Cal.com `/eks`, and Contra storefront links. Do not leak frozen ventures, private local paths, or non-profit `Ehab Khedr Research` sales mixing.
- **Code vs. Management Scope:** Keep roadmaps, workbooks, and task boards outside this repository.

## PR & Deploy Discipline

- Branch from `origin/main` (`<prefix>/<category>/<item>`), open a PR, wait for automated reviewers (e.g., Cursor Bugbot) to finish, fix every valid finding, merge to `main`, and verify live `HTTP 200` on `https://ehabkhedr.studio/` after `wrangler deploy`.

## CodeScene

After changing code, run `code_health_review` on the changed files. If Code Health drops, fix the issues, run the review again, and use `code_health_score` to confirm the result. Before finishing, run `pre_commit_code_health_safeguard` and only stop when it passes.
