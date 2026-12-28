/**
 * Every collection of content on the site, and the shape of an entry in each.
 *
 * The tables in `src/data/tables` hold the facts, one row an entry, and a row points to another
 * with `reference()`. Writing that runs to paragraphs or has links in it is MDX, a file an entry.
 * The files in `src/data/resumes` and `src/data/pages` pick entries to show, in order.
 * `src/data/README.md` explains how to add to them.
 */
import { defineCollection, reference, type ImageFunction } from 'astro:content';
import { RESUME_PRIVATE_DIR } from 'astro:env/server';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** A table: one YAML file, with the id of each row as its key. */
const table = (name: string) => file(`src/data/tables/${name}.yaml`);

const year = z.number().int().min(1990).max(2100);
const link = z.strictObject({ label: z.string(), href: z.url() });

/** A screenshot in `src/assets/pictures/`. Astro reads its size and makes the sizes a page loads. */
const picture = (image: ImageFunction) =>
  z.strictObject({
    src: image(),
    /** What it shows, for someone who cannot see it. */
    alt: z.string(),
    /** A line under it. */
    caption: z.string().optional(),
  });

/* ---------- The tables ---------- */

/** Where else to find me. */
const links = defineCollection({ loader: table('links'), schema: link.extend({ name: z.string() }) });

/** An employer. Its years come from its roles. */
const jobs = defineCollection({
  loader: table('jobs'),
  schema: z.strictObject({
    org: z.string(),
    place: z.string().optional(),
    /** What the organization is. */
    about: z.string().optional(),
    /** What I did there, in a few words. */
    summary: z.string().optional(),
  }),
});

/** A title held at a job. */
const roles = defineCollection({
  loader: table('roles'),
  schema: z
    .strictObject({
      job: reference('jobs'),
      title: z.string(),
      start: year,
      /** Left out while I still hold it. */
      end: year.optional(),
    })
    .refine(({ start, end }) => end === undefined || end >= start, 'ends before it starts'),
});

/** Who the work was for, beyond the employer. */
const clients = defineCollection({
  loader: table('clients'),
  schema: z.strictObject({
    name: z.string(),
    /** One that cannot be named in public. The name then only describes it. */
    unnamed: z.boolean().optional(),
  }),
});

/** A subject a piece of work can belong to. */
const areas = defineCollection({ loader: table('areas'), schema: z.strictObject({ label: z.string() }) });

/** A technology or method, and how it is spelled everywhere. */
const tech = defineCollection({ loader: table('tech'), schema: z.strictObject({ name: z.string() }) });

/** A feature or project, with its outcome. */
const work = defineCollection({
  loader: table('work'),
  schema: z
    .strictObject({
      title: z.string(),
      /** The product's own name, where it has one. */
      name: z.string().optional(),
      /** Left out for a project of my own. */
      job: reference('jobs').optional(),
      /** The titles I held while I did it. */
      roles: z.array(reference('roles')).optional(),
      client: reference('clients').optional(),
      start: year.optional(),
      /** Left out while it is still going. */
      end: year.optional(),
      /** The most important first. */
      areas: z.array(reference('areas')).min(1),
      tech: z.array(reference('tech')).default([]),
      problem: z.string().optional(),
      /** What my part was. */
      contribution: z.string(),
      approach: z.string().optional(),
      /** A left-to-right flow, drawn as chips. */
      steps: z.array(z.string()).optional(),
      /** Addresses to list, when the work was many sites. */
      sites: z.array(z.string()).optional(),
      /** Nothing gets in without one. */
      outcome: z.strictObject({ headline: z.string(), text: z.string().optional() }),
      link: link.optional(),
    })
    .refine(({ start, end }) => end === undefined || (start !== undefined && end >= start), 'ends before it starts'),
});

/** What I did, one sentence a row, as a résumé says it. */
const duties = defineCollection({
  loader: table('duties'),
  schema: z
    .strictObject({
      job: reference('jobs').optional(),
      /** Every piece of work the sentence is about. */
      work: z.array(reference('work')).optional(),
      text: z.string(),
    })
    .refine(({ job, work }) => job !== undefined || work !== undefined, 'needs a job or a piece of work'),
});

/** A number worth showing, and what it counts. */
const facts = defineCollection({
  loader: table('facts'),
  schema: z.strictObject({
    value: z.string(),
    text: z.string(),
    /** The piece of work the number comes from. */
    work: reference('work').optional(),
  }),
});

/** A paragraph that introduces me. */
const summaries = defineCollection({ loader: table('summaries'), schema: z.strictObject({ text: z.string() }) });

/** What I am good at, in a few words. */
const strengths = defineCollection({ loader: table('strengths'), schema: z.strictObject({ label: z.string() }) });

/** Talks, podcasts, writing, mentoring and volunteering. */
const community = defineCollection({
  loader: table('community'),
  schema: z.strictObject({ label: z.string(), text: z.string() }),
});

const education = defineCollection({
  loader: table('education'),
  schema: z.strictObject({ degree: z.string(), school: z.string() }),
});

const nonprofit = defineCollection({
  loader: table('nonprofit'),
  schema: z.strictObject({ role: z.string(), org: z.string() }),
});

/** What a case study adds to the words it shows. */
const extras = (image: ImageFunction) => ({
  pictures: z.array(picture(image)).optional(),
  /** Buttons that lead to the work itself. */
  links: z.array(link).optional(),
  /** Marks the most recent one with a "New!" sticker. */
  fresh: z.boolean().optional(),
});

/** A case study on the home page: a piece of work, or words of its own. */
const cases = defineCollection({
  loader: table('cases'),
  schema: ({ image }) =>
    z.union([
      z.strictObject({ work: reference('work'), ...extras(image) }),
      z.strictObject({
        title: z.string(),
        /** Where and when. */
        context: z.string(),
        rows: z.array(z.strictObject({ label: z.string(), text: z.string() })),
        /** A left-to-right flow, drawn as chips. */
        flow: z.array(z.string()).optional(),
        tags: z.array(z.string()),
        ...extras(image),
      }),
    ]),
});

/* ---------- Writing ---------- */

/** One of the things I do, as a card on the home page. The card's words are the body of its file. */
const disciplines = defineCollection({
  loader: glob({ base: 'src/data/disciplines', pattern: '*.mdx' }),
  schema: z.strictObject({
    icon: z.enum(['full-stack', 'tokens', 'architecture', 'design-to-code', 'agents', 'leadership']),
    title: z.string(),
  }),
});

/**
 * A side project on the home page. Its name and link come from its piece of work, and its words
 * are the body of its file. On a phone, what is inside `<More>` waits behind a button.
 */
const projects = defineCollection({
  loader: glob({ base: 'src/data/projects', pattern: '*.mdx' }),
  schema: ({ image }) =>
    z.strictObject({
      work: reference('work'),
      /** One line above the name: what kind of thing it is. */
      kind: z.string(),
      stack: z.array(z.string()),
      pictures: z.array(picture(image)).optional(),
      /** The larger projects get a full-width window. */
      featured: z.boolean().optional(),
    }),
});

/* ---------- The files that pick from the tables ---------- */

/** A row of a table, or words that a version of the résumé writes for itself. */
const rowOr = <Table extends Parameters<typeof reference>[0], Own extends z.ZodType>(name: Table, own: Own) =>
  z.union([reference(name), own]);

/** A version of the résumé: its own few lines, and the rows to show, in order. */
const resume = z.strictObject({
  name: z.string(),
  location: z.string(),
  /** Contact details. Only a version outside git has them. */
  email: z.email().optional(),
  phone: z.string().optional(),
  /** Short role line under the name. */
  headline: z.string(),
  tagline: z.string(),
  links: z.array(reference('links')),
  summaries: z.array(rowOr('summaries', z.strictObject({ text: z.string() }))),
  strengths: z.array(rowOr('strengths', z.strictObject({ label: z.string() }))),
  /** Figures in the band under the summary: four in one row, or six in two. */
  facts: z.array(rowOr('facts', z.strictObject({ value: z.string(), text: z.string() }))),
  /** Jobs in full. */
  jobs: z.array(
    z.strictObject({
      job: reference('jobs'),
      /** The employer's name as this version writes it, where that differs from the table. */
      org: z.string().optional(),
      sections: z
        .array(
          z.strictObject({
            title: z.string().optional(),
            duties: z.array(rowOr('duties', z.strictObject({ text: z.string() }))).min(1),
            /** Most important first. A sheet shows as many as fit beside the text. */
            tech: z.array(reference('tech')),
          }),
        )
        .min(1),
    }),
  ),
  /** Jobs on one line each. */
  earlier: z.array(reference('jobs')),
  /** Projects of my own: a duty about one, or a project written out here. */
  projects: z.array(
    z.union([
      z.strictObject({ duty: reference('duties'), tech: z.array(reference('tech')) }),
      z.strictObject({ name: z.string(), link: link.optional(), text: z.string(), tech: z.array(reference('tech')) }),
    ]),
  ),
  community: z.array(rowOr('community', z.strictObject({ label: z.string(), text: z.string() }))),
  education: z.array(reference('education')),
  nonprofit: z.array(reference('nonprofit')),
  /** How many Letter pages it should fill. */
  pages: z.number().int().min(1).default(2),
  /** Puts the version online at /r/<code>/. Long and random, because the code is the only lock. */
  code: z
    .string()
    .regex(/^[a-z0-9]{16,}$/)
    .optional(),
});

/** The public résumé. */
const resumes = defineCollection({
  loader: glob({ base: 'src/data/resumes', pattern: 'public.yaml' }),
  schema: resume,
});

/**
 * Versions for a specific audience. They are in a folder outside git, which `.env` names, and are
 * never deployed. Without that folder the example stands in, so the pages can still be tried.
 */
const versions = defineCollection({
  loader: glob(RESUME_PRIVATE_DIR ? { base: RESUME_PRIVATE_DIR, pattern: '*.yaml' } : { base: 'src/data/resumes', pattern: 'example.yaml' }),
  schema: resume,
});

/** The home page: its own words, and what it shows from the tables. */
const homePage = defineCollection({
  loader: glob({ base: 'src/data/pages', pattern: 'home.yaml' }),
  schema: z.strictObject({
    hero: z.strictObject({
      eyebrow: z.string(),
      /** The words inside [brackets] are set in the brush script. */
      title: z.string(),
      lede: z.string(),
    }),
    /** The picture that goes with a link to the site. */
    share: z.strictObject({ subject: z.string(), address: z.string() }),
    facts: z.array(reference('facts')),
    now: z.string(),
    /** Only things I have shipped with. */
    tech: z.array(z.strictObject({ group: z.string(), items: z.array(z.string()) })),
    /** These get a star, and come first in their group. */
    starred: z.array(z.string()),
    disciplines: z.array(reference('disciplines')),
    cases: z.array(reference('cases')),
    /** A paragraph each. */
    about: z.array(z.string()),
    /** Where else to find me: a button each, under the paragraphs. */
    profiles: z.array(reference('links')),
  }),
});

/** The page with every piece of work on it. */
const workPage = defineCollection({
  loader: glob({ base: 'src/data/pages', pattern: 'work.yaml' }),
  schema: z.strictObject({
    title: z.string(),
    text: z.string(),
    /** For search engines. */
    description: z.string(),
    /** The button on the home page that leads here. */
    cta: z.string(),
    pieces: z.array(reference('work')),
    /** Side projects, shown in full under the pieces. */
    projects: z.array(reference('projects')),
  }),
});

/** The page about the design tokens. Its words are the body of the file, with the things they talk about set among them. */
const tokensPage = defineCollection({
  loader: glob({ base: 'src/data/pages', pattern: 'tokens.mdx' }),
  schema: z.strictObject({
    title: z.string(),
    text: z.string(),
    /** For search engines. */
    description: z.string(),
    /** What each figure at the top counts. The figures themselves are counted from the files. */
    stats: z.strictObject({
      tokens: z.string(),
      themes: z.string(),
      colors: z.string(),
      files: z.string(),
      uses: z.string(),
      users: z.string(),
    }),
  }),
});

/** The about page. Its words are the body of the file. */
const aboutPage = defineCollection({
  loader: glob({ base: 'src/data/pages', pattern: 'about.mdx' }),
  schema: z.strictObject({
    title: z.string(),
    text: z.string(),
    /** For search engines. */
    description: z.string(),
    /** Talks, podcasts and mentoring, listed at the end of the page. */
    community: z.array(reference('community')),
  }),
});

/** The contact page. The form's own words are in its component. */
const contactPage = defineCollection({
  loader: glob({ base: 'src/data/pages', pattern: 'contact.yaml' }),
  schema: z.strictObject({
    title: z.string(),
    text: z.string(),
    /** For search engines. */
    description: z.string(),
    /** The button on other pages that leads here. */
    cta: z.string(),
  }),
});

export const collections = {
  links,
  jobs,
  roles,
  clients,
  areas,
  tech,
  work,
  duties,
  facts,
  summaries,
  strengths,
  community,
  education,
  nonprofit,
  cases,
  disciplines,
  projects,
  resumes,
  versions,
  homePage,
  workPage,
  tokensPage,
  aboutPage,
  contactPage,
};
