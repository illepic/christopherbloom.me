# christopherbloom.me

Personal site and résumé for Christopher Bloom, built with [Astro](https://astro.build).

One set of content and one set of design tokens produce three things: the home page, the HTML résumé at `/resume/`, and every résumé PDF. The components the pages are built from are documented in a [Storybook](https://christopherbloom.me/storybook/) that is published with the site.

## How it fits together

| What | Where |
| --- | --- |
| Design tokens (colour, type, space) in Design Tokens Community Group format | `src/tokens/tokens.json` |
| Tokens turned into CSS custom properties, with light, dark and print values | `src/tokens/css.ts` |
| Résumé content | `src/data/resume.ts` |
| Home page content (hero, disciplines, case studies, about) | `src/data/site.ts` |
| Components, each with its stories beside it | `src/components/` |
| Token pages and the welcome page shown in Storybook | `src/stories/` |
| Storybook configuration | `.storybook/` |
| Résumé layout, shared by screen and PDF | `src/components/ResumeDoc.astro` |
| Versions for a specific audience, one file each (not in git) | `src/data/variants/` |

## Setting up

You need [Bun](https://bun.sh) and Node.js 22.23.4 or later (the current LTS is fine).

```sh
bun install
bun run browser      # once: downloads the Chromium that prints PDFs and takes screenshots
```

On a fresh Ubuntu, that Chromium also needs a few system packages:

```sh
sudo apt-get install libnss3 libnspr4 libasound2t64 fonts-liberation fonts-noto-core
```

On Windows, work inside WSL and keep the project in the Linux filesystem (for example `~/code`), not under `/mnt/c`. Smart App Control blocks the native modules Astro loads when it runs under Windows itself, and the dev server cannot watch files across `/mnt/c`.

## Commands

```sh
bun run dev          # local site at http://localhost:4321, reloads as you edit
bun run storybook    # local Storybook at http://localhost:6006
bun run build        # the deployed site in dist/, with Storybook in dist/storybook/
bun run pdf          # build and print every résumé PDF
bun run screens      # build the site, then save screenshots to .screens/ for design review
```

## Components and Storybook

Anything that repeats on a page is an Astro component in `src/components/`, with a `.stories.ts` file next to it. Storybook renders the `.astro` files themselves, through [`@storybook-astro/framework`](https://storybook-astro.org).

- A story passes props as `args`. Slot content goes in `args.slots`.
- `.storybook/preview.ts` loads the same fonts, stylesheet and tokens as the site's layout, and adds a light and dark switch to the toolbar.
- The published Storybook is static: each story is rendered once at build time, so the Controls panel is read-only there. Controls work in `bun run storybook`.
- The Foundations pages read `src/tokens/tokens.json` directly.

The link from the home page to `/storybook/` only works in a full build (`bun run build`), not in `bun run dev`.

`bun run pdf` writes:

- `public/christopher-bloom-resume.pdf`: the general résumé. It is committed and published with the site.
- `resumes/christopher-bloom-<slug>.pdf`: one per file in `src/data/variants/`. These are ignored by git.

It prints with the Chromium from `bun run browser`. If that is missing it tries an installed Chrome, then Edge; set `PDF_BROWSER=chrome` or `PDF_BROWSER=msedge` to choose one.

## Making a version for a specific audience

Different readers need a different emphasis: a customer's vendor-vetting team, a conference committee, a speaker bio.

1. Copy `src/data/variants/example.ts` to `src/data/variants/<slug>.ts`.
2. Change the headline, summary, bullets or section order. Put private contact details there, not in `resume.ts`.
3. Run `bun run pdf`.

These pages are built only when `RESUME_VARIANTS=1` is set, which only the PDF build does. The deployed site never contains them.

## Why the PDF is plain underneath

Screen readers and other software read the text of a PDF in the order it was written. The résumé is a single column of real text with real headings and list markers, and it avoids positioned elements, which a browser writes to the PDF out of order.

## Deploying

The site is static and runs on Cloudflare Workers as static assets; `wrangler.jsonc` holds the configuration. In the Cloudflare dashboard, connect this repository to a Worker and use:

- Build command: `bun install --frozen-lockfile && bun run build`
- Deploy command: `npx wrangler deploy`

Every push to `main` then builds and deploys.
