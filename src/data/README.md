# The site's content

All of it is in [Astro content collections](https://docs.astro.build/en/guides/content-collections/). `src/content.config.ts` names every collection and gives the shape of an entry in each.

Every fact is a row in a table, written once. Rows point to each other by id. The résumés and the pages are made by picking rows, so a correction in a table reaches all of them.

```text
tables/       the facts: one file per collection, one row per entry
disciplines/  the cards under "What I do": one MDX file each
projects/     the side projects: one MDX file each
resumes/      what each version of the résumé shows: its own few lines, and lists of ids
pages/        what the home page and the work page show: their own words, and lists of ids
```

## The tables

A row's key is its id: lower-case words joined by hyphens.

| Table | A row is | Points to |
| --- | --- | --- |
| `jobs` | an employer | |
| `roles` | a title held, with its years | `job` → jobs |
| `work` | a feature or project, with its outcome | `job` → jobs, `roles` → roles, `client` → clients, `areas` → areas, `tech` → tech |
| `duties` | one sentence for a résumé | `job` → jobs, `work` → work |
| `facts` | a number and what it counts | `work` → work |
| `clients` | who the work was for, beyond the employer | |
| `areas` | a subject, with a button on `/work/` | |
| `tech` | a technology or method, and how it is spelled | |
| `summaries`, `strengths` | a paragraph, a few words | |
| `community` | talks, podcasts, writing, mentoring | |
| `education`, `nonprofit`, `links` | a degree, a position, a profile | |
| `cases` | a case study on the home page | `work` → work |

The fields of each table are described at the top of its file, and `src/content.config.ts` has the exact shapes. A field that points to another table is a `reference()` there.

Two rules keep the tables clean:

- **A table holds facts, never layout.** Headings, order and which rows to show belong in `resumes/` and `pages/`.
- **What can be worked out isn't written down.** A job's years come from its roles. A case study made from a piece of work shows that piece's words.

## Writing with links in it

Text in a table is plain: what is typed is what shows. Writing that runs to paragraphs or links somewhere is an MDX file instead, with its facts at the top and its words below, in Markdown. A link is `[the words](https://the.address)`.

- `disciplines/` has a card each: an `icon` and a `title`, then a sentence or two.
- `projects/` has a side project each. `work` names the piece of work that has its name and link. The first paragraph always shows. Put the rest inside `<More about="the project's name">`, and on a phone it waits behind a "Read more" button.

`>-` starts a text that can run over several lines and use any punctuation. A figure that is meant as text, such as `"21"`, needs quotes.

## Add things

- **A job:** a row in `jobs`, and at least one in `roles`.
- **A project:** a row in `work`, then its id in `pages/work.yaml` at the place it should show on `/work/`. `outcome` is required, and the build stops without one. If there isn't one to give yet, leave the project out until there is.
- **A project on the résumé:** also a row in `duties` that points to it, then that duty's id in a file in `resumes/`.
- **Another way to say the same thing:** another row in `duties`, with the same links. To find every sentence about a project, search `duties` for its id.
- **A technology:** a row in `tech`, then its id where it was used. It gets a button on `/work/` once two projects have it.
- **A case study on the home page:** a row in `cases`, then its id in `pages/home.yaml`.
- **A side project on the home page:** a file in `projects/`, then its name, without `.mdx`, in `pages/home.yaml`.

The filters on `/work/` are part of the address, so a link can open the page already filtered: `/work/?area=agents`, `/work/?where=phase2&tech=drupal`.

## Make a version of the résumé

A version is a file like `resumes/public.yaml`: a headline and tagline, then every section as a list of ids, in the order they show. `resumes/example.yaml` is one to copy.

1. Name a folder outside the project in `.env` (see `.env.example`), and copy `resumes/example.yaml` into it as `<name>.yaml`.
2. Set the headline and tagline, then list ids in the order you want.
   - `jobs` shows a job in full. Each section under it has a title, duties, and the technologies to show beside them.
   - `earlier` shows a job on one line.
   - `projects` lists duties about projects of my own. `projects: []` shows none.
3. Where the version needs something the tables don't say, write it out in place of the id. A duty becomes `- text: …`, a fact `- value: …` with `text: …`, and a project a `name`, `text` and `tech`. A job takes an `org` beside its id to show the employer under another name. Those words stay in that file.
4. It can have an `email` and a `phone`. The public résumé has neither.
5. Run `bun run dev:variants` and open `/resume/<name>/`, or run `bun run pdf`.

The versions in that folder are the `versions` collection. Without the folder, the example is its only entry.

## How a page reads it

A page asks for its entries with `getCollection()` and `getEntries()` from `astro:content`, and hands plain values to its components. The two files in `src/lib/` do the looking up that more than one page needs: `resume.ts` puts a version of the résumé together, and `work.ts` gives a piece of work, a case study or a side project the names its ids stand for.

Components never read the collections. Their stories use the examples in `src/stories/examples/`.

## Check it

Astro checks every entry against its shape when it builds or starts the dev server. A misspelled field, a missing one or a wrong kind of value stops it, with the file and the field. An id that does not exist is reported the same way, with the entry and the field that names it.

```sh
bun run check:private                  # nothing from the versions outside git is in a file git would publish
bun scripts/check-private.ts dist      # the same, and nothing private is in the built site
```
