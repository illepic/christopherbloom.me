# The library

Everything the résumé can say is written once, in YAML. A version of the résumé is a short file that picks pieces by id and puts them in order. The work page and some of the home page are made from the same pieces.

| File | What it holds |
| --- | --- |
| `library.yaml` | The pieces: jobs, work with its outcomes, blocks of work, facts, summary paragraphs, strengths, projects, community rows, earlier jobs, education, nonprofit, links |
| `public.yaml` | The public résumé: which pieces it shows |
| `home.yaml` | The figures and the speaking list on the home page |
| `example.yaml` | A version to copy |
| `private/<name>.yaml` | A version for a specific audience |
| `private/_library.yaml` | Pieces only those versions use, in the same shape as `library.yaml` |
| `private/_contact.yaml` | `email` and `phone`, shown on all of those versions |

Git ignores `private/`, at the top of the project. `RESUME_PRIVATE_DIR` in `.env` can name another folder to use in its place (see `private.ts`). The public résumé cannot use a piece from there: the build stops and says the id does not exist.

## Ids

A piece's id is the key it is written under: lower-case words joined by hyphens. Each id is used once within its section.

A text can have more than one wording. Keep them together, so a fact that changes is changed in one place:

```yaml
  talks:
    label: Talks
    text:
      short: >-
        21 conference and meetup talks, including…
      full: >-
        21 conference and meetup talks from 2013 to 2024, including…
```

`talks` means the first wording. `talks/full` asks for the other. Duties, summary paragraphs, projects and community rows can all have wordings.

`>-` starts a text that can run over several lines and use any punctuation.

## Add a piece of work

A piece of work is one feature or project, with what came of it. Write it under `work`, and it appears on `/work/`:

```yaml
work:
  token-engine:
    title: Knapsack's design-token engine
    job: knapsack
    period: 2021 to 2026
    areas: [design-systems, full-stack]
    line: >-
      Built most of the platform's design-token engine…
    problem: >-
      A big design system has thousands of tokens…
    role: >-
      I built most of the token engine over five years…
    approach: >-
      Its collections and modes mirror Figma Variables…
    outcome:
      headline: In production at Fortune 500 companies
      text: >-
        Fortune 500 design-system teams run it in production…
    tech: [TypeScript, Design tokens]
```

- `title`, `areas`, `role` and `outcome` are required. **The build stops on a piece without an outcome.** If there isn't one to give yet, leave the piece out until there is.
- `line` is the piece in one sentence for the résumé, and any piece with a `job` needs one. The piece's id then works as a duty, in a block or in a version, so the page and the résumé share one entry. It can have wordings, like any duty.
- `areas` are ids from the `areas` list above it. Each is a button on the page. To add a subject, add it to that list.
- A technology gets a button once two pieces use it, so spell it the same way each time.
- Leave `job` out for a project of your own. `place` replaces the employer's name, for a customer who can't be named.
- `problem`, `approach`, `period`, `flow`, `tech` and `link` are optional.
- The page shows pieces in the order they are written.

The filters are part of the address, so a link can open the page already filtered: `/work/?area=agents`, `/work/?where=phase2&tech=drupal`.

A piece in `private/_library.yaml` never appears on the page. Only private versions can use its line.

## Add a duty

Write it in the block it belongs to, under a new id:

```yaml
    duties:
      - single-sign-on: >-
          Led the move of every Knapsack user to Auth0…
```

To use the same duty in another block, put only its id there:

```yaml
    duties:
      - single-sign-on
```

To word it differently in that other block, add a wording. Its text goes there, and the id ties the two together:

```yaml
    duties:
      - single-sign-on/short: >-
          …
```

## Add a block

A block is a title, its duties and its technologies, most important first. `job` is an id from `jobs`.

```yaml
blocks:
  knapsack-architecture:
    job: knapsack
    title: Architecture
    duties:
      - token-engine: >-
          Built most of the platform's design-token engine…
    tech:
      - TypeScript
      - React
```

If two blocks use the same technologies, give the list an id in one of them (`tech:`, then `full-stack:`, then the list under it) and write `tech: full-stack` in the other.

A new block shows up once a version lists it.

## Add a fact

Facts fill the achievements strip. A version picks four or six.

```yaml
facts:
  talks:
    value: 21
    text: conference and meetup talks
```

Some numbers are also in sentences elsewhere. When one changes, search the folder for it.

## Make a version

1. Copy `example.yaml` to `private/<name>.yaml`. Make that folder if it is not there yet.
2. Set the headline and tagline, then list ids in the order you want. A section you leave out follows the public résumé. `projects: []` shows none.
3. To change a block for this version only, list it like this, with any of the three fields:

   ```yaml
   blocks:
     - block: knapsack-architecture
       title: Platform architecture
       duties:
         - token-engine
         - read-only-deploys
       tech: full-stack
   ```

4. If it needs something the public résumé does not say, write that in `private/_library.yaml`. To add a wording to a public piece from there, write `id/wording: the text` in the same section, or in the duties of a block.
5. Run `bun run dev:variants` and open `/resume/<name>/`, or run `bun run pdf`. A dev server that is already running needs a restart to find a new version. Later edits show when you refresh the page.

The email and phone come from `private/_contact.yaml`:

```yaml
email: "name@example.com"
phone: "555-555-0100"
```

## Check it

```sh
bun src/data/library/check.ts        # every version holds together, and nothing private is in a file git would publish
bun src/data/library/check.ts dist   # the same, and nothing private is in the built site
```

A misspelled id, a repeated id or a missing field stops the build, and the message gives the file and the id.
