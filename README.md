# Apps That Matter

Apps That Matter is an independent product studio building AI-powered software. This repository contains the company’s responsive website, built with React, TypeScript, Vite, and Tailwind CSS.

## What’s included

- A product-first home page: Koonj, OpenMarkdown and LangBraid are available now.
- The Products page lists **OpenMarkdown by Apps That Matter**, **Koonj** and **LangBraid**.
- A Koonj product page (`/koonj/`) with a product tour, features, transparent recall, AI/MCP, security and FAQ sections, plus a separate download page (`/koonj/download/`) with koonj CLI install instructions and links to the [Koonj documentation](https://koonj-docs.appsthatmatter.uk).
- A LangBraid product page (`/langbraid/`) for the open-source Java AI agent framework, with an interactive agent anatomy and playground, code examples, a crash-and-resume demo, run records, providers, Maven and Gradle setup and FAQ. It links to the [LangBraid documentation](https://langbraid-docs.appsthatmatter.uk).
- A blog (`/blog/`), linked from the top navigation, with short highlights, cover images and tags. Each post is a Markdown file that links to the full article on Substack, Tech Spaghetti or both.
- A Calendly booking pop-up for 30-minute calls, alongside email enquiries.
- A home-page Community section that invites visitors to the [Apps That Matter Discord](https://discord.gg/2BaYR5xCqf).
- Footer icons for GitHub, LinkedIn, Discord and Substack, a Community column, and smaller links to Tech Spaghetti (WordPress) and DEV.
- Support: **Support** in the header and footer links to the [support site](https://support.appsthatmatter.uk), where customers ask ATM Assist or raise a ticket. The support site is part of Apps That Matter, not a separate product, so it isn't listed under Products. The support policy (best-effort terms, issue trackers, security reports) opens from **Support policy** beside Privacy and Disclaimer. The support email is atmenterprise23@gmail.com.
- A privacy notice (`/privacy/`) and a website disclaimer (`/disclaimer/`), both covering the website and the support site.
- Reusable ATM logo assets, favicons, and an Apple touch icon.

## Local development

Use **Node.js 24** and npm, matching the deployment workflow.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000/](http://localhost:3000/).

The website is a static frontend. No API keys, environment file, or backend server are required. An internet connection is needed for Google Fonts and the Calendly scheduler.

## Checks and production build

```sh
# Check TypeScript
npm run lint

# Generate the production website in dist/
npm run build

# Preview the production build locally
npm run preview
```

Use the URL printed by Vite. The configured base path is `/` for the GitHub Pages custom domain.

## Project structure

```text
index.html                     Home page metadata (one entry HTML per route below)
products/ releases/ blog/ openmarkdown/ koonj/ koonj/download/ langbraid/ privacy/ disclaimer/
                               Per-route entry HTML with page-specific metadata
src/
  main.tsx                     Client entry: hydrates the prerendered page
  prerender.tsx                Server render used by scripts/prerender.mjs
  App.tsx                      Home and products pages, routing by path
  OpenMarkdown.tsx             OpenMarkdown product page (styles in openmarkdown.css)
  KoonjPage.tsx                Koonj product and download pages (styles in koonj.css)
  LangBraidPage.tsx            LangBraid product page (styles in langbraid.css)
  LegalPage.tsx                Website privacy and disclaimer documents
  BlogPage.tsx, blog.ts        Blog list and post pages, and the Markdown parser
  products.ts, legalUrls.ts    Product catalogue and shared URLs
  analytics.ts                 Consent-gated analytics
  index.css                    Site styles and responsive layouts
  components/                  Site chrome, dialogs, menus, search, logo
  components/ui/               Radix-based UI primitives
blog_posts/                    Blog highlights, one Markdown file per post
public/                        Static files copied as-is to the site root
  atm-logo*, favicon*          Logo variants and browser icons
  blog/covers/                 Blog cover images
  koonj/, openmarkdown/, langbraid/
                               Product screenshots, diagrams, video and icons
scripts/prerender.mjs          Injects prerendered HTML into dist/ after build, and creates the blog post pages
marketing/                     Launch posts and promo images (not deployed)
  brand/                       Social banners and cover images
  <product>/<date>-<topic>/    Material for each launch or release
.claude/skills/social-launch/  Skill that generates the marketing/ material
vite.config.ts                 Build configuration and route entries
.github/workflows/deploy.yml   GitHub Pages deployment
```

Vite copies files from `public/` into the build output. Reference public assets using `import.meta.env.BASE_URL` in application code and `%BASE_URL%` in `index.html`, so URLs work under the deployed base path.

## Updating the website

- **Content and projects:** edit `src/App.tsx`. Project interface graphics are labeled illustrative concepts.
- **Design:** edit `src/index.css`.
- **Brand assets:** update the relevant files in `public/`. The inline, square, and icon variants are selected by `src/components/Logo.tsx`.
- **Scheduling:** update `bookingUrl` in `src/components/BookingDialog.tsx`. The current booking page is [Apps That Matter on Calendly](https://calendly.com/atmenterprise23/30min). The scheduler loads when a visitor opens the booking dialog; a direct link is available as a fallback.
- **Contact and social links:** edit `src/App.tsx` for contact information and `src/components/SiteChrome.tsx` for footer profiles. The Discord invite is `discordUrl` in `src/components/Discord.tsx`.
- **Support site and support email:** edit `src/contact.ts`. The support dialog is `src/components/LegalDialog.tsx`.
- **Privacy and disclaimer:** edit `src/LegalPage.tsx` and keep the privacy notice consistent with any changes to data collection or integrations, including the support site's (`atm-support` and `atm-support-agent`).
- **Page title, description, and favicons:** edit `index.html`.

### Publishing release notes

Release notes live in `release_notes/<product>/releases.md` (`koonj`, `openmarkdown` or `langbraid`) and appear on `/releases/`, on each product’s “Releases” link, and as the “New” pill on the home page. Add the newest release at the top of the file:

```md
## 0.2.0 — Short title
Date: 2026-12-07
Download: [Label for the main download](https://…)
Download: [Any extra link](https://…)
Summary: One sentence under the title (optional).

### Improvements
- Bullets support **bold**, `code` and [links](https://…).
  - Indent two spaces for a sub-point.
```

Push to `main` and the deploy workflow publishes it. The build fails with a clear message if a release has no valid `Date:` or the folder isn’t a known product, so a broken note never goes live.

### Publishing a blog post

Posts are short highlights that link to the full article. To add one:

1. Save a 1200×630 cover image in `public/blog/covers/`.
2. Create `blog_posts/<slug>.md`. The file name becomes the address, `/blog/<slug>/`.

```md
---
title: "My post: a subtitle"
date: 2026-12-21
excerpt: One or two sentences for the card, search and social previews.
cover: my-post.jpg
coverAlt: What the cover image shows
tags: [Generative AI, Open source]
substack: https://appsthatmatter.substack.com/p/…
techSpaghetti: https://tech-spaghetti.com/…
---

A short introduction.

## Highlights

- Bullets, numbered lists, `>` quotes, **bold**, `code` and [links](https://…) are supported.
```

Give at least one of `substack` and `techSpaghetti`. Keep each value on one line. Reuse existing tags where they fit, because a tag becomes a filter button on `/blog/` once two posts share it.

Push to `main` and the deploy workflow publishes the post with its own page, social preview and sitemap entry. The build fails with a clear message if a field, link or cover image is missing.

## Deployment

The [GitHub Actions workflow](.github/workflows/deploy.yml) runs when changes are pushed to `main`. It installs dependencies with `npm ci`, builds the site, and publishes `dist/` to the `gh-pages` branch.

Configure GitHub Pages to serve from the root of the `gh-pages` branch. The workflow requires permission to write repository contents.

For a different repository path or hosting at a domain root, update `base` in `vite.config.ts` before building. Keep the deployed site’s privacy information aligned with the hosting provider in use.

## License

See [LICENSE](LICENSE).
