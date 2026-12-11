# christopherbloom.me

Personal site and résumé for Christopher Bloom, built with [Astro](https://astro.build).

One set of content and one set of design tokens produce three things: the home page, the HTML résumé at `/resume/`, and every résumé PDF.

## How it fits together

| What | Where |
| --- | --- |
| Design tokens (colour, type, space) in Design Tokens Community Group format | `src/tokens/tokens.json` |
| Tokens turned into CSS custom properties, with light, dark and print values | `src/tokens/css.ts` |
| Résumé content | `src/data/resume.ts` |
| Home page content (hero, disciplines, case studies, about) | `src/data/site.ts` |
| Résumé layout, shared by screen and PDF | `src/components/ResumeDoc.astro` |
| Versions for a specific audience, one file each (not in git) | `src/data/variants/` |

## Commands

```sh
bun install
bun run dev          # local site at http://localhost:4321
bun run build        # the deployed site, in dist/
bun run pdf          # build and print every résumé PDF
```

`bun run pdf` writes:

- `public/christopher-bloom-resume.pdf`: the general résumé. It is committed and published with the site.
- `resumes/christopher-bloom-<slug>.pdf`: one per file in `src/data/variants/`. These are ignored by git.

It prints with a browser that is already installed (Chrome, then Edge). Set `PDF_BROWSER=msedge` to choose one.

## Making a version for a specific audience

Different readers need a different emphasis: a customer's vendor-vetting team, a conference committee, a speaker bio.

1. Copy `src/data/variants/example.ts` to `src/data/variants/<slug>.ts`.
2. Change the headline, summary, bullets or section order. Put private contact details there, not in `resume.ts`.
3. Run `bun run pdf`.

These pages are built only when `RESUME_VARIANTS=1` is set, which only the PDF build does. The deployed site never contains them.

## Why the PDF is plain underneath

Screen readers and other software read the text of a PDF in the order it was written. The résumé is a single column of real text with real headings and list markers, and it avoids positioned elements, which a browser writes to the PDF out of order.
## Building on Windows with Smart App Control

Smart App Control blocks the unsigned native modules that Astro's compiler loads, so `astro build` fails under Windows itself. Build inside WSL instead, and print from Windows, where Edge is available:

```sh
# in WSL, from the project folder
bun install
bun run build
bun run pdf:build

# in Windows (Git Bash or PowerShell), from the project folder
bun run pdf:print
```

On macOS and Linux with Chrome installed, `bun run pdf` does both steps.

## Deploying

The site is static and runs on Cloudflare Workers as static assets; `wrangler.jsonc` holds the configuration. In the Cloudflare dashboard, connect this repository to a Worker and use:

- Build command: `bun install --frozen-lockfile && bun run build`
- Deploy command: `npx wrangler deploy`

Every push to `main` then builds and deploys.
