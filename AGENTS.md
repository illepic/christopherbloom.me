## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Components

Everything on the site is a component with typed props and token-based styles. Read "Components and Storybook" in `README.md` before adding or changing one, and run `bun run check` afterwards.

## Writing

Every word a visitor reads is in Bloom's voice: the files in `src/data/`, the MDX pages, text inside components, alt text and the README. He writes the way he talks, which is personal and colloquial. It is not corporate and it is not polished.

### Cadence comes first

Machine writing is easiest to spot by its rhythm, and he spots it right away. Be very careful here. Check every paragraph for these before anything else:

- **Threes.** Three adjectives, three clauses or three examples in a row. If there are two things, list two. If there are five, list five.
- **The line that says why it matters.** A closing sentence that sums up or sells what came before it, like "And that's why it matters" or "That's the whole point". Stop when the facts stop.
- **The short punch.** A short sentence put after a long one for effect, like "The deadline didn't move."
- **Matched sentences.** Two or more sentences in a row built the same way, or a paragraph where every sentence is about the same length.
- **The setup.** "Here's the thing:", "The result?", a question that the next sentence answers, or a colon before a reveal.
- **"X, not Y"**, and "It isn't X. It's Y."
- **A clause that closes a list by pointing back at it**, like "…and pages are made only of those".

The way people talk is uneven. Some sentences run long and some are plain, and a paragraph can just end.

### Tone

- Personal. It's "I" and "my", about what he did and what he thought of it. An aside is welcome ("Or I screwed up.").
- Colloquial. Contractions and everyday words: "a bunch of", "pretty much", "figured out", "nerd out".
- Not hyper-professional. No phrases from a company bio, like "passionate about", "proven track record" or "best-in-class".
- Résumé bullets in `src/data/tables/duties.yaml` are the exception. They stay formal.
- American spelling. "Addon" is one word. "Design system" is two words and never hyphenated, also before a noun: "a design system platform". The same goes for "design tokens": "the design token engine".
- When he gives the wording, use it as given.

### Say it plainly

- A heading is a plain label for what is under it: "The token files", "Fluid sizes".
- Use the technical word for a technical thing: "hard-code", "overrides", "a minimum, a maximum and a growth rate".
- Say what is there now. Leave out what was removed, unless the piece is about the change.
- Say a thing once. If a headline already says it, the text under it adds something or is left out.
- Keep it short. Cut any sentence the reader would not miss.
- No sentence that announces what the page is about to do ("This page walks through…").
- Nothing acts like a person. A component does not "ask for" a token, and a résumé does not "wear" a theme.
- No slogans or sayings.
- No long dashes. Use a comma, a colon, or two sentences.
- Use the Oxford comma in a list of three or more: "subject, place, or technology". A pair takes none: "design and engineering".

### Lines that were rewritten

| Before | After |
| --- | --- |
| A decision with a name | What a token is |
| My résumé wears it | My résumé uses it on screen and in the PDF |
| Join the client's team, play by their rules, and fix the problem where it lives | I joined the client's team and followed their process |
| Then enterprise customers showed up with way more code, and the cracks showed | It was fine until enterprise customers showed up with way more code |

Before showing him copy, read each sentence and ask whether he would say it out loud to a friend. If he wouldn't, rewrite it.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
