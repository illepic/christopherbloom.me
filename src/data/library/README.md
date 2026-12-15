# The résumé library

Everything the résumé can say is written once, in YAML. A version of the résumé is a short file that picks pieces by id and puts them in order.

| File | What it holds |
| --- | --- |
| `library.yaml` | The pieces: jobs, blocks of work, facts, summary paragraphs, strengths, projects, community rows, earlier jobs, education, nonprofit, links |
| `public.yaml` | The public résumé: which pieces it shows |
| `home.yaml` | The figures and the speaking list on the home page |
| `example.yaml` | A version to copy |
| `../variants/<name>.yaml` | A version for a specific audience |
| `../variants/_library.yaml` | Pieces only those versions use, in the same shape as `library.yaml` |
| `../variants/_contact.yaml` | `email` and `phone`, shown on all of those versions |

Git ignores everything in `src/data/variants/`. The public résumé cannot use a piece from there: the build stops and says the id does not exist.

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

1. Copy `example.yaml` to `src/data/variants/<name>.yaml`. Make that folder if it is not there yet.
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

4. If it needs something the public résumé does not say, write that in `src/data/variants/_library.yaml`. To add a wording to a public piece from there, write `id/wording: the text` in the same section, or in the duties of a block.
5. Run `bun run dev:variants` and open `/resume/<name>/`, or run `bun run pdf`. A dev server that is already running needs a restart to find a new version. Later edits show when you refresh the page.

The email and phone come from `src/data/variants/_contact.yaml`:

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
