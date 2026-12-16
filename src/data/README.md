# The site's data

Every fact is a row in a table, written once. Rows point to each other by id. The résumés and the pages are made by picking rows, so a correction in a table reaches all of them.

```text
tables/    the facts: one file per table
resumes/   what each version of the résumé shows: lists of ids
pages/     what the home page shows: lists of ids
library/   the code that joins them and checks them
site.ts    the home page's own writing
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

`person.yaml` is the one file that isn't a table. The fields of each table are described at the top of its file, and `library/schema.ts` has the exact shapes and the list of links.

Two rules keep the tables clean:

- **A table holds facts, never layout.** Headings, order and which rows to show belong in `resumes/` and `pages/`.
- **What can be worked out isn't written down.** A job's years come from its roles. A duty about a piece of work gets its job from that work.

`>-` starts a text that can run over several lines and use any punctuation.

## Add things

- **A job:** a row in `jobs`, and at least one in `roles`.
- **A project:** a row in `work`. It appears on `/work/` by itself, in the order of the file. `outcome` is required, and the build stops without one. If there isn't one to give yet, leave the project out until there is.
- **A project on the résumé:** also a row in `duties` that points to it, then that duty's id in a file in `resumes/`.
- **Another way to say the same thing:** another row in `duties`, with the same links. To find every sentence about a project, search `duties` for its id.
- **A technology:** a row in `tech`, then its id where it was used. It gets a button on `/work/` once two projects have it.

The filters on `/work/` are part of the address, so a link can open the page already filtered: `/work/?area=agents`, `/work/?where=phase2&tech=drupal`.

## Make a version of the résumé

1. Copy `resumes/example.yaml` to `private/<name>.yaml`, at the top of the project. Make that folder if it is not there yet.
2. Set the headline and tagline, then list ids in the order you want. A section you leave out follows `resumes/public.yaml`.
   - `jobs` shows a job in full. Each section under it has a title, duties, and the technologies to show beside them.
   - `earlier` shows a job on one line.
   - `projects` lists duties about projects of my own.
3. If it needs something the public résumé doesn't say, add the row to a file in `private/tables/`, named like the public table. Those rows can point to public ones. They can't replace them, and they never appear on `/work/`.
4. Run `bun run dev:variants` and open `/resume/<name>/`, or run `bun run pdf`. A dev server that is already running needs a restart to find a new version. Later edits show when you refresh the page.

The email and phone come from `private/_contact.yaml`:

```yaml
email: "name@example.com"
phone: "555-555-0100"
```

Git ignores `private/`. `RESUME_PRIVATE_DIR` in `.env` can name another folder to use in its place (see `library/private.ts`). The public résumé can't use a private row: the build stops and says the id does not exist.

## Check it

```sh
bun run check:private                # every link and version holds together, and nothing private is in a file git would publish
bun src/data/library/check.ts dist   # the same, and nothing private is in the built site
```

A misspelled id, a repeated id or a missing field stops the build, and the message gives the file and the id.
