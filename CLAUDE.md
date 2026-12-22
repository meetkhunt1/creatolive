# Creatolive website — project guide

Next.js 15 static site (`output: "export"`) for creatolive.com, hosted on
Hostinger. Read this before committing or pushing.

## Branches: where to push

| Branch | What it is | Push here? |
|---|---|---|
| `main` | The live site's source. **Every push to `main` deploys** (see below). | Only finished, checked work, by merging a work branch. Never push half-done work. |
| `deploy` | Build output written by CI. Hostinger pulls this into `public_html`. | **Never.** CI force-overwrites it on every run. |
| work branches (`redesign`, `fix-…`, `add-…`) | Where all day-to-day work happens. | **Yes, always push work here.** |
| `claude/…` | Branches made by Claude cloud sessions. | Review before merging; don't build on them blindly. |

**Rule: never commit straight to `main`.** Make or reuse a work branch, push
it, then merge into `main` only when the change is ready to go live.

```bash
git switch -c fix-contact-form      # new work branch (or: git switch redesign)
git add -A && git commit -m "…"
git push -u origin fix-contact-form # safe: does not deploy
```

### Going live

1. Pull first: `git fetch origin` and merge `origin/main` into your branch,
   because others (and cloud sessions) also push to `main`.
2. Check the production build passes (see "Checks" below).
3. Merge the branch into `main` (pull request on GitHub, or locally) and push
   `main`.
4. GitHub Actions (`.github/workflows/deploy.yml`) runs `next build` and
   publishes `./out` to the `deploy` branch.
5. In Hostinger: hPanel → Advanced → GIT → **Deploy**. The site is live only
   after this click.

## GitHub account: push as `meetkhunt1`

This repo pushes over HTTPS with the GitHub CLI login, set in the repo's own
git config (`credential.https://github.com.helper = !gh auth git-credential`).
Commits are authored as `meetkhunt1` (GitHub no-reply email).

- Before pushing, `gh auth status` must show **`meetkhunt1` as the active
  account**. If not: `gh auth switch --user meetkhunt1`.
- Don't switch the remote back to the `github-meet` SSH alias: that key
  belongs to a different account (`kevind0088`).

## Never commit (the repo is public)

These are in `.gitignore`; keep them out:

- `Creatolive - Company Profile.pdf` (internal business document)
- `sourcecode.html`, `reference/adacted/` (the design reference site's own
  page and stylesheet, kept locally for reference only)
- `public/img/placeholder-*`, `public/video/placeholder/` (reference-site
  placeholder media)
- any `.env*` or credentials file

## Checks before merging into `main`

- **Types:** `npx tsc --noEmit -p .` (stale `.next/types` errors for moved
  pages are harmless while the dev server is running).
- **Build:** do **not** run `next build` in this folder while the dev server
  is running: both use `.next` and the build kills the dev server. Build in a
  separate git worktree instead, or stop the dev server first.
- Look at the changed pages in the browser on desktop and phone width.

## Where things live

- Pages: `app/(site)/…` (normal site, wrapped by `components/layout/SiteShell`)
  and `app/(landing)/…` (standalone ad landing pages with their own styles).
- Copy and settings: `lib/*-content.ts` (home, about, services, contact,
  portfolio, Rajkot page). SEO helpers: `lib/seo.ts`.
- Styles: tokens in `app/styles/tokens.css`, redesign layer in
  `app/styles/theme.css`. Brand accent is blue `#348bff` (`var(--brand)`).
- Icons: copy from the owner's library (`D:\Harsh Video Editing Style\library\icons`)
  into `public/icons/ui/`; don't hand-draw icons.
