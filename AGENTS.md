## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Components

Everything on the site is a component with typed props and token-based styles. Read "Components and Storybook" in `README.md` before adding or changing one, and run `bun run check` afterwards.

## Writing

Every word a visitor reads is in Bloom's voice: the files in `src/data/`, the MDX pages, text inside components, alt text and the README. He talks plainly. Copy that sounds machine-written gets rewritten.

Voice:

- Write the way he talks. First person, contractions, short sentences, everyday words. "A bunch of", "pretty much" and "figured out" are fine.
- Résumé bullets in `src/data/tables/duties.yaml` are the exception. They stay formal.
- American spelling. "Addon" is one word.
- When he gives the wording, use it as given.

Say it plainly:

- A heading is a plain label for what is under it: "The token files", "Fluid sizes".
- Use the technical word for a technical thing: "hard-code", "overrides", "a minimum, a maximum and a growth rate".
- Say what is there now. Leave out what was removed, unless the piece is about the change.
- Say a thing once. If a headline already says it, the text under it adds something or is left out.
- Keep it short. Cut any sentence the reader would not miss.

Leave these out:

- A sentence that announces what the page is about to do ("This page walks through…").
- A list of three written for its rhythm. List what there is, however many.
- "X, not Y", and "It isn't X. It's Y."
- Things that act like people. A component does not "ask for" a token, and a résumé does not "wear" a theme.
- Slogans, sayings and short dramatic sentences ("The deadline didn't move.").
- A clause that closes a list by pointing back at it ("…and pages are made only of those").
- Long dashes. Use a comma, a colon or two sentences.

Lines that were rewritten, as a guide:

| Before | After |
| --- | --- |
| A decision with a name | What a token is |
| My résumé wears it | My résumé uses it on screen and in the PDF |
| Join the client's team, play by their rules, and fix the problem where it lives | I joined the client's team and followed their process |
| Then enterprise customers showed up with way more code, and the cracks showed | It was fine until enterprise customers showed up with way more code |

Before showing him copy, read each sentence and ask whether he would say it out loud to a colleague. If he wouldn't, rewrite it.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
