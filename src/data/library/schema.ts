/**
 * The shape of a row in each table, the links between tables, and the shape of the files that pick
 * rows to show. Objects are strict, so a misspelled field is reported instead of ignored.
 */
import { z } from 'astro/zod';

const text = z.string().min(1, 'is empty');
const texts = z.array(text).min(1, 'is empty');
/** An id, and the key of every row. */
export const id = z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/, 'an id is lower-case words joined by hyphens, starting with a letter');
const ids = z.array(id).min(1, 'is empty');
const year = z.string().regex(/^\d{4}$/, 'a year has four digits');
const link = z.strictObject({ label: text, href: z.url() });

/** One row of each table. A table is `src/data/tables/<name>.yaml`: rows by id. */
export const rows = {
  links: link,
  jobs: z.strictObject({ org: text, place: text.optional(), about: text.optional(), summary: text.optional() }),
  roles: z.strictObject({ job: id, title: text, start: year, end: year.optional() }),
  clients: z.strictObject({ name: text, unnamed: z.literal('true').optional() }),
  areas: text,
  tech: text,
  work: z.strictObject({
    title: text,
    name: text.optional(),
    job: id.optional(),
    roles: ids.optional(),
    client: id.optional(),
    start: year.optional(),
    end: year.optional(),
    areas: ids,
    tech: ids.optional(),
    problem: text.optional(),
    contribution: text,
    approach: text.optional(),
    steps: texts.optional(),
    sites: texts.optional(),
    outcome: z.strictObject({ headline: text, text }),
    link: link.optional(),
  }),
  duties: z.strictObject({ job: id.optional(), work: ids.optional(), text }),
  facts: z.strictObject({ value: text, text, work: id.optional() }),
  summaries: text,
  strengths: text,
  community: z.strictObject({ label: text, text }),
  education: z.strictObject({ degree: text, school: text }),
  nonprofit: z.strictObject({ role: text, org: text }),
};
export type TableName = keyof typeof rows;
export type Row<Name extends TableName> = z.output<(typeof rows)[Name]>;

/** Every field that holds ids, and the table they are in. */
export const references: { table: TableName; field: string; to: TableName }[] = [
  { table: 'roles', field: 'job', to: 'jobs' },
  { table: 'work', field: 'job', to: 'jobs' },
  { table: 'work', field: 'roles', to: 'roles' },
  { table: 'work', field: 'client', to: 'clients' },
  { table: 'work', field: 'areas', to: 'areas' },
  { table: 'work', field: 'tech', to: 'tech' },
  { table: 'duties', field: 'job', to: 'jobs' },
  { table: 'duties', field: 'work', to: 'work' },
  { table: 'facts', field: 'work', to: 'work' },
];

/** The one file that is not a table. */
export const personSchema = z.strictObject({ name: text, location: text });

/** A version of the résumé: its headline, and the ids to show, in order. */
export const resumeSchema = z.strictObject({
  headline: text,
  tagline: text,
  links: ids.optional(),
  summaries: z.array(id).optional(),
  strengths: z.array(id).optional(),
  facts: z.array(id).optional(),
  /** Jobs in full. */
  jobs: z
    .array(
      z.strictObject({
        job: id,
        sections: z.array(z.strictObject({ title: text.optional(), duties: ids, tech: ids })).min(1, 'is empty'),
      }),
    )
    .optional(),
  /** Jobs on one line each. */
  earlier: z.array(id).optional(),
  projects: z.array(z.strictObject({ duty: id, tech: ids })).optional(),
  community: z.array(id).optional(),
  education: z.array(id).optional(),
  nonprofit: z.array(id).optional(),
  pages: z.coerce.number().int().min(1).optional(),
});

/** What the home page picks for itself. */
export const homeSchema = z.strictObject({ facts: z.array(id), community: z.array(id) });

/** The private contact details. */
export const contactSchema = z.strictObject({ email: z.email(), phone: text.optional() });
