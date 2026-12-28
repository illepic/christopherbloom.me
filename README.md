# christopherbloom.me

Personal site and résumé for Christopher Bloom, built with [Astro](https://astro.build).

One set of content and one set of design tokens produce seven things: the home page, the work page at `/work/`, the tokens page at `/tokens/`, the about page at `/about/`, the contact page at `/contact/`, the HTML résumé at `/resume/`, and every résumé PDF. The components the pages are built from are documented in a [Storybook](https://storybook.christopherbloom.me/) on its own subdomain.

## How it fits together

| What | Where |
| --- | --- |
| Design tokens (color, type, space, size, motion, breakpoints) in Design Tokens Community Group format 2025.10: one file for what never changes, one for each theme, one for the résumé's sheet of paper, and a resolver file that says how they combine | `src/tokens/` |
| How [Terrazzo](https://terrazzo.app) builds the tokens into CSS custom properties, with light, dark, paper and print values, and into a typed module. `data-theme` on the page or on any element picks the theme for everything inside it. `bun run tokens` builds them, and so does every other command first. The output is not committed | `terrazzo.config.ts`, output in `src/tokens/build/` |
| What is put together from tokens in plain CSS: fluid sizes, bevels, shadows, tones and the wallpaper | `src/styles/global.css` |
| All the content, as Astro content collections: linked tables of facts, and the files that pick from them for each page and résumé | `src/data/`, described by `src/content.config.ts` |
| The code that looks up what a page shows in those collections | `src/lib/` |
| The few values that are not content: the menu, and where Storybook is | `src/consts.ts` |
| The web fonts. The `font.family` tokens name them, and Astro downloads them, serves them from the site and makes each a stand-in of the same width so that nothing moves when it arrives | `fonts` in `astro.config.mjs` |
| How long browsers keep each kind of file | `public/_headers` |
| Components, each with its stories beside it | `src/components/`, one folder per kind |
| The rules for components, as a script | `scripts/check-components.ts` |
| Token pages and the welcome page shown in Storybook, and the example content its stories use | `src/stories/` |
| Storybook configuration | `.storybook/` |
| The filters on the work page | `src/scripts/work-filter.ts` |
| The tokens page: its words and layout in one MDX file, what it reads out of the token files and the components' own source at build time, and its two small scripts (the theme switch and the width slider) | `src/data/pages/tokens.mdx`, `src/lib/tokens.ts`, `src/scripts/mode-switch.ts`, `src/scripts/fluid-demo.ts` |
| The about page: its words in one MDX file | `src/data/pages/about.mdx` |
| The contact page: its words, and the form's server code | `src/data/pages/contact.yaml`, `worker/` |
| Résumé layout, shared by screen and PDF | `src/components/resume/` |
| Versions for a specific audience (not in git) | the folder named in `.env` |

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
bun run build        # the deployed site, in dist/
bun run build:storybook   # the deployed Storybook, in storybook-static/
bun run pdf          # build and print every résumé PDF
bun run links        # put the versions that have a private address online
bun run check        # types, and the rules for components
bun run test         # tests for the contact form's server code
bun run share        # the picture that goes with a link to the site, public/share.png
bun run screens      # build, then save screenshots to .screens/ for design review
```

## Components and Storybook

Everything on the site is an Astro component in `src/components/`, with a `.stories.ts` file next to it. `bun run check` holds them to these rules:

- Pages only put components together. They have no plain elements, classes or styles.
- Props are typed. One that chooses a space, a size or a tone takes its options from the tokens (`src/tokens/types.ts`).
- Styles sit in the component's own file and take every color, length and time from the tokens. Sizes relative to the text or the screen (`em`, `%`, `fr`) are fine. A value that cannot be a token has a comment that starts with `raw:` and says why.
- Media queries only use the widths in the `breakpoint` tokens.
- Every component has a story, or is listed in the story of the component it is part of.

A component has no outer margin. Space between components comes from `Stack`, `Cluster` and `Grid`.

Storybook renders the `.astro` files themselves, through [`@storybook-astro/framework`](https://storybook-astro.org).

- A story passes props as `args`. Slot content goes in `args.slots`.
- `.storybook/preview.ts` loads the same fonts, stylesheet and tokens as the site's layout, and adds a light and dark switch to the toolbar.
- The published Storybook is static: each story is rendered once at build time, so the Controls panel is read-only there. Controls work in `bun run storybook`.
- The Foundations pages read the token files in `src/tokens/` directly.

`bun run pdf` writes:

- `public/christopher-bloom-resume.pdf`: the general résumé. It is committed and published with the site.
- `pdf/christopher-bloom-<name>.pdf` in the folder that `.env` names: one per version there. That folder is outside git.

It prints with the Chromium from `bun run browser`. If that is missing it tries an installed Chrome, then Edge; set `PDF_BROWSER=chrome` or `PDF_BROWSER=msedge` to choose one.

## Making a version for a specific audience

Different readers need a different emphasis: a customer's vendor-vetting team, a conference committee, a speaker bio.

1. Make a folder outside the project, copy `.env.example` to `.env`, and name the folder there.
2. Copy `src/data/resumes/example.yaml` into that folder as `<name>.yaml` and change it. `src/data/README.md` says how.
3. Run `bun run pdf`. The PDF is written to `pdf/` in that folder.
4. To see it in the browser, run `bun run dev:variants` and open `/resume/<name>/`. Its download button gives the PDF from step 3.

These pages are built only when `RESUME_VARIANTS` is set, which only those two commands do. The deployed site never contains them, and `bun run build` checks that nothing private is in what it built.

## Putting a version online at a private address

A version can have its own page online, at an address nobody can guess: `christopherbloom.me/r/<code>/`.

1. Add a `code` line to the version's file, with at least 16 random lowercase letters and digits. `openssl rand -hex 8` makes one.
2. Run `bun run pdf`, so the page's download button has the PDF.
3. Run `bun run links`. It builds the pages on this machine and uploads them to a third Worker, `christopherbloom-links` (`wrangler.links.jsonc`). The first time, run `bunx wrangler login` before it.

To take a page down, remove its `code` line and run `bun run links` again.

The code is the only lock. Anyone who has the address can read the page and pass it on. The pages ask search engines to stay out, and they send no referrer to the sites they link to.

Cloudflare never builds this Worker, because the files it needs are outside git. Its route, `christopherbloom.me/r/*`, runs before the site's own Worker, so the site still answers every other address. `astro.links.config.mjs` puts the pages' scripts and fonts under `/r/` too, and `links/public/.assetsignore` keeps the rest of the build off the Worker.

## Why the PDF is plain underneath

Screen readers and other software read the text of a PDF in the order it was written. The résumé is real text with real headings and list markers. The boxes beside each job are ordinary grid cells that follow the work they belong to, so they read in the right order. It avoids positioned elements, which a browser writes to the PDF out of order, and letter-spaced capitals, which some software reads as separate words.

`src/scripts/paginate.ts` lays the résumé out on Letter sheets, for the screen and the PDF alike, and picks the largest type that fills them. `bun run pdf` reports the size it chose.

## Deploying

The site and the Storybook are both static, apart from one address that answers the contact form (`worker/README.md` covers that and its setup). Each runs on its own Cloudflare Worker as static assets, built from this one repository. In the Cloudflare dashboard, connect the repository to two Workers:

| | Site | Storybook |
| --- | --- | --- |
| Address | `christopherbloom.me` | `storybook.christopherbloom.me` |
| Worker name | `christopherbloom-me` | `christopherbloom-storybook` |
| Configuration | `wrangler.jsonc` | `wrangler.storybook.jsonc` |
| Build command | `bun install --frozen-lockfile && bun run build` | `bun install --frozen-lockfile && bun run build:storybook` |
| Deploy command | `npx wrangler deploy` | `npx wrangler deploy --config wrangler.storybook.jsonc` |

Every push to `main` then builds and deploys both. The Storybook's configuration names its subdomain as a custom domain, so the first deploy creates the DNS record and certificate. It has no preview URLs, so turn off builds for other branches on that Worker.
