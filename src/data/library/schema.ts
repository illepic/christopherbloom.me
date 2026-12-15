/**
 * The shapes of the YAML files in the résumé library.
 * Objects are strict, so a misspelled field is reported instead of ignored.
 */
import { z } from 'astro/zod';

const ID = '[a-z][a-z0-9]*(?:-[a-z0-9]+)*';

const id = z.string().regex(new RegExp(`^${ID}$`), 'an id is lower-case words joined by hyphens, starting with a letter');

/** An id, or `id/wording` for one wording of a text that has several. */
const ref = z
  .string()
  .regex(
    new RegExp(`^${ID}(?:/${ID})?$`),
    'expected an id (lower-case words joined by hyphens), or `id/wording`. To write a new text, put it after an id',
  );

const line = z.string().min(1, 'is empty');
const lines = z.array(line).min(1, 'is empty');

/** One text, or several named wordings of it. The first is the one used unless another is asked for. */
const wordings = z.union([
  line,
  z.record(id, line).refine((named) => Object.keys(named).length > 0, 'needs at least one wording'),
]);

/** A list item or value that writes one piece down under its id. */
const defines = <Value extends z.ZodType>(key: typeof id, value: Value) =>
  z
    .record(key, value)
    .refine((entry) => Object.keys(entry).length === 1, 'one id here; is the indentation right, or a list dash missing?');

const link = z.strictObject({ label: line, href: z.url() });

/** The public library and the private one have this same shape, and either can leave sections out. */
export const librarySchema = z
  .strictObject({
    person: z.strictObject({ name: line, location: line }),
    links: z.record(id, link),
    summary: z.record(ref, wordings),
    strengths: z.record(id, line),
    facts: z.record(id, z.strictObject({ value: line, text: line })),
    jobs: z.record(
      id,
      z.strictObject({
        org: line,
        place: line.optional(),
        period: line,
        about: line.optional(),
        roles: z.array(z.strictObject({ title: line, period: line.optional() })).min(1, 'is empty'),
      }),
    ),
    areas: z.record(id, line),
    /** Features and projects. None gets in without its outcome. */
    work: z.record(
      id,
      z.strictObject({
        title: line,
        // Left out for a project of my own.
        job: id.optional(),
        // Shown instead of the employer's name.
        place: line.optional(),
        period: line.optional(),
        areas: z.array(id).min(1, 'is empty'),
        line: wordings.optional(),
        problem: line.optional(),
        role: line,
        approach: line.optional(),
        outcome: z.strictObject({ headline: line, text: line }),
        flow: lines.optional(),
        tech: lines.optional(),
        link: link.optional(),
      }),
    ),
    blocks: z.record(
      id,
      z.strictObject({
        job: id,
        title: line.optional(),
        duties: z.array(z.union([ref, defines(ref, wordings)])).min(1, 'is empty'),
        // An id of a list written elsewhere, a list, or a list with an id so others can use it.
        tech: z.union([id, lines, defines(id, lines)]),
      }),
    ),
    // In these two, `id/wording: text` adds a wording to a piece written elsewhere.
    projects: z.record(
      ref,
      z.union([line, z.strictObject({ name: line, link: link.optional(), text: wordings, tech: lines })]),
    ),
    community: z.record(ref, z.union([line, z.strictObject({ label: line, text: wordings })])),
    earlier: z.record(id, z.strictObject({ org: line, title: line, period: line, note: line.optional() })),
    education: z.record(id, line),
    nonprofit: z.record(id, line),
  })
  .partial();

/** A version of the résumé: the words only it has, and ordered lists of ids. */
export const versionSchema = z.strictObject({
  headline: line,
  tagline: line,
  links: z.array(id).min(1, 'is empty').optional(),
  summary: z.array(ref).optional(),
  strengths: z.array(id).optional(),
  facts: z.array(id).optional(),
  blocks: z
    .array(
      z.union([
        id,
        z.strictObject({
          block: id,
          title: line.optional(),
          duties: z.array(ref).min(1, 'is empty').optional(),
          tech: z.union([id, lines]).optional(),
        }),
      ]),
    )
    .optional(),
  earlier: z.array(id).optional(),
  projects: z.array(ref).optional(),
  community: z.array(ref).optional(),
  education: z.array(id).optional(),
  nonprofit: z.array(id).optional(),
  pages: z.coerce.number().int().min(1).optional(),
});

/** What the home page picks for itself. */
export const homeSchema = z.strictObject({ facts: z.array(id), community: z.array(ref) });

/** The private contact details. */
export const contactSchema = z.strictObject({ email: z.email(), phone: line.optional() });
