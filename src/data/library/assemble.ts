/**
 * Joins the tables into what the résumés and pages show. Everything here takes text and returns
 * data, with no file access, because Storybook also runs it in the browser.
 *
 * A mistake in the YAML stops the build with the file and the id. Each step collects all of its
 * problems first, so one run shows them together.
 */
import { parseDocument } from 'yaml';
import { z } from 'astro/zod';
import type { Job, Resume, WorkPiece } from '../resume';
import { homeSchema, id, personSchema, references, resumeSchema, rows, type Row, type TableName } from './schema';

/** A YAML file: its path, for messages, and what is in it. */
export type Source = { file: string; text: string };

export type Tables = { [Name in TableName]: Map<string, Row<Name>> };
export type Data = { person: z.output<typeof personSchema>; tables: Tables };

function stopOn(problems: string[]) {
  if (problems.length > 0) throw new Error(`Site data\n${problems.map((problem) => `  - ${problem}`).join('\n')}`);
}

/** Schema problems in plain words. Values are never repeated, because some of these files are private. */
const explain = (issues: readonly z.core.$ZodIssue[]): string[] =>
  issues.map((issue) => {
    let say = issue.message.endsWith('received undefined') ? 'missing' : issue.message;
    if (issue.code === 'unrecognized_keys') say = `no field is called ${issue.keys.map((key) => `"${key}"`).join(' or ')} here`;
    if (issue.code === 'invalid_key') say = issue.issues[0]?.message ?? issue.message;
    return [...issue.path.map((key) => (typeof key === 'number' ? `item ${key + 1}` : String(key))), say].join(': ');
  });

/**
 * Parse one file and check its shape. `secret` keeps the file's text out of syntax errors,
 * which otherwise quote the line.
 */
export function read<Schema extends z.ZodType>({ file, text }: Source, schema: Schema, secret = false): z.output<Schema> {
  // With the failsafe schema every value is text, so `21`, `2014` and `no` need no quotes.
  const doc = parseDocument(text, { schema: 'failsafe' });
  stopOn(
    doc.errors.map((error) =>
      secret
        ? `${file}: ${error.code} on line ${error.linePos?.[0].line}`
        : `${file}: ${error.message.trim().replace('Map keys must be unique', 'The same id or field is written twice')}`,
    ),
  );
  const result = schema.safeParse(doc.toJS() ?? {});
  if (!result.success) stopOn(explain(result.error.issues).map((problem) => `${file}: ${problem}`));
  return result.data as z.output<Schema>;
}

const nameOf = (file: string) => file.replace(/^.*\//, '').replace(/\.ya?ml$/, '');
const list = (value: unknown) => (value === undefined ? [] : [value].flat()) as string[];

/**
 * Read the table files and check every link between them. Two files can have the same name, one
 * public and one private: their rows go in one table, and neither can replace a row of the other.
 */
export function readTables(sources: Source[]): Data {
  const problems: string[] = [];
  const writtenIn = new Map<string, string>();
  const tables = Object.fromEntries(Object.keys(rows).map((name) => [name, new Map()])) as unknown as Tables;
  let person: Data['person'] | undefined;

  for (const source of sources) {
    const name = nameOf(source.file);
    if (name === 'person') {
      person = read(source, personSchema);
      continue;
    }
    if (!(name in rows)) {
      problems.push(`${source.file}: no table is called "${name}". There is: ${Object.keys(rows).join(', ')}`);
      continue;
    }
    for (const [key, row] of Object.entries(read(source, z.record(id, rows[name as TableName])))) {
      const first = writtenIn.get(`${name} ${key}`);
      if (first) problems.push(`${source.file}: "${key}" is already in ${first}`);
      else (tables[name as TableName] as Map<string, unknown>).set(key, row);
      writtenIn.set(`${name} ${key}`, source.file);
    }
  }
  const at = (table: TableName, id: string) => `${writtenIn.get(`${table} ${id}`)}: ${id}`;

  for (const { table, field, to } of references) {
    for (const [id, row] of tables[table]) {
      for (const ref of list((row as Record<string, unknown>)[field])) find(tables, to, ref, `${at(table, id)}: ${field}`, problems);
    }
  }

  for (const table of ['roles', 'work'] as const) {
    for (const [id, { start, end }] of tables[table]) {
      if (end && !start) problems.push(`${at(table, id)}: has an \`end\` and no \`start\``);
      if (end && start && end < start) problems.push(`${at(table, id)}: ends before it starts`);
    }
  }
  for (const id of tables.jobs.keys()) {
    if (rolesAt(tables, id).length === 0) problems.push(`${at('jobs', id)}: no row in roles has this job`);
  }
  for (const [id, { job, roles = [] }] of tables.work) {
    for (const role of roles) {
      const held = tables.roles.get(role);
      if (held && held.job !== job) problems.push(`${at('work', id)}: roles: "${role}" is a role at ${held.job}, and this work has ${job ? `the job ${job}` : 'no job'}`);
    }
  }
  for (const [id, duty] of tables.duties) {
    if (!duty.job && !duty.work) problems.push(`${at('duties', id)}: needs a \`job\` or \`work\``);
    if (new Set(jobsOf(tables, duty)).size > 1) problems.push(`${at('duties', id)}: its links lead to different jobs`);
  }

  if (!person) problems.push('person.yaml: missing');
  stopOn(problems);
  return { person: person!, tables };
}

/** Look a row up, or note that it does not exist and which ones do. */
function find<Name extends TableName>(tables: Tables, table: Name, id: string, where: string, problems: string[]) {
  const row = tables[table].get(id) as Row<Name> | undefined;
  if (row === undefined) problems.push(`${where}: "${id}" is not in ${table}. There is: ${[...tables[table].keys()].join(', ')}`);
  return row;
}

/** The titles held at a job, newest first. */
const rolesAt = (tables: Tables, job: string) =>
  [...tables.roles.values()].filter((role) => role.job === job).sort((a, b) => Number(b.start) - Number(a.start));

/** The jobs a duty's links lead to. Work of my own has none. */
const jobsOf = (tables: Tables, duty: Row<'duties'>) => [...list(duty.job), ...(duty.work ?? []).map((id) => tables.work.get(id)?.job)];

const years = (start: string, end?: string) => (end === start ? start : `${start} to ${end ?? 'present'}`);

/** A job's years run from its first role to its last. */
function jobYears(roles: Row<'roles'>[]) {
  const ends = roles.flatMap(({ end }) => end ?? []).sort();
  return years(roles.at(-1)!.start, ends.length < roles.length ? undefined : ends.at(-1));
}

/** Put a version of the résumé together. Sections it leaves out come from `fallback`, the public one. */
export function assembleResume({ person, tables }: Data, source: Source, fallback?: Source): Resume {
  const { file } = source;
  const version = { ...(fallback && read(fallback, resumeSchema)), ...read(source, resumeSchema) };
  const problems: string[] = [];

  /** What a section lists. */
  const listed = <Section extends 'links' | 'summaries' | 'strengths' | 'facts' | 'jobs' | 'earlier' | 'projects' | 'community' | 'education' | 'nonprofit'>(
    section: Section,
  ) => {
    const items = version[section];
    if (!items) problems.push(`${file}: ${section}: missing`);
    const keys = (items ?? []).map((item) => (typeof item === 'string' ? item : 'job' in item ? item.job : item.duty));
    for (const key of keys.filter((key, index) => keys.indexOf(key) !== index)) problems.push(`${file}: ${section}: "${key}" is listed twice`);
    return (items ?? []) as NonNullable<(typeof version)[Section]>;
  };
  /** The rows a section lists, from the table with the same name. */
  const pick = <Name extends 'links' | 'summaries' | 'strengths' | 'facts' | 'community' | 'education' | 'nonprofit'>(name: Name) =>
    listed(name).flatMap((id) => find(tables, name, id, `${file}: ${name}`, problems) ?? []) as Row<Name>[];
  const techNames = (ids: string[], where: string) => ids.flatMap((id) => find(tables, 'tech', id, `${where}: tech`, problems) ?? []);

  const experience = listed('jobs').flatMap(({ job: id, sections }): Job[] => {
    const where = `${file}: jobs: ${id}`;
    const job = find(tables, 'jobs', id, where, problems);
    if (!job) return [];
    const roles = rolesAt(tables, id);
    return [
      {
        org: job.org,
        place: job.place,
        about: job.about,
        period: jobYears(roles),
        // One role has the same years as the job.
        roles: roles.map(({ title, start, end }) => ({ title, period: roles.length > 1 ? years(start, end) : undefined })),
        work: sections.map(({ title, duties, tech }) => ({
          label: title,
          bullets: duties.flatMap((ref) => {
            const duty = find(tables, 'duties', ref, `${where}: duties`, problems);
            if (duty && !jobsOf(tables, duty).includes(id)) problems.push(`${where}: duties: "${ref}" belongs to another job`);
            return duty?.text ?? [];
          }),
          tech: techNames(tech, where),
        })),
      },
    ];
  });

  const inFull = new Set(version.jobs?.map(({ job }) => job));
  const earlier = listed('earlier').flatMap((id) => {
    const where = `${file}: earlier`;
    if (inFull.has(id)) problems.push(`${where}: "${id}" is already under jobs`);
    const job = find(tables, 'jobs', id, where, problems);
    if (!job) return [];
    const roles = rolesAt(tables, id);
    return { org: job.org, title: roles.map(({ title }) => title).join(', '), period: jobYears(roles), note: job.summary };
  });

  const projects = listed('projects').flatMap(({ duty: ref, tech }) => {
    const where = `${file}: projects`;
    const duty = find(tables, 'duties', ref, where, problems);
    if (!duty) return [];
    if (duty.work?.length !== 1) {
      problems.push(`${where}: "${ref}" has to be about one piece of work`);
      return [];
    }
    const { name, title, link } = tables.work.get(duty.work[0])!;
    return { name: name ?? title, link, text: duty.text, tech: techNames(tech, where) };
  });

  const resume: Resume = {
    ...person,
    headline: version.headline,
    tagline: version.tagline,
    links: pick('links'),
    summary: pick('summaries'),
    strengths: pick('strengths'),
    highlights: pick('facts'),
    experience,
    earlier,
    projects,
    community: pick('community'),
    education: pick('education').map(({ degree, school }) => `${degree}, ${school}`),
    nonprofit: pick('nonprofit').map(({ role, org }) => `${role}, ${org}`),
    ...(version.pages && { pages: version.pages }),
  };
  stopOn(problems);
  return resume;
}

/** Where a project of my own belongs, next to the employers. */
const OWN = { id: 'own', label: 'My own projects' };

/** Every piece of work, in the order of the table, with the names its ids stand for. */
export const assembleWork = ({ tables }: Data): WorkPiece[] =>
  [...tables.work].map(([id, row]) => {
    const { title, name, problem, contribution, approach, steps, sites, outcome, link } = row;
    const where = row.job ? { id: row.job, label: tables.jobs.get(row.job)!.org } : OWN;
    const client = row.client ? tables.clients.get(row.client) : undefined;
    return {
      id,
      title,
      name: name ?? title,
      where,
      // The title names a client who can be named. The card has to say what the others are.
      place: client?.unnamed ? client.name : where.label,
      period: row.start && years(row.start, row.end),
      areas: row.areas.map((area) => ({ id: area, label: tables.areas.get(area)! })),
      tech: (row.tech ?? []).map((tech) => tables.tech.get(tech)!),
      problem,
      contribution,
      approach,
      steps,
      sites,
      outcome,
      link,
    };
  });

/** The rows the home page picks for itself. */
export function assembleHome({ tables }: Data, source: Source) {
  const { file } = source;
  const picks = read(source, homeSchema);
  const problems: string[] = [];
  const community = picks.community.flatMap((id) => find(tables, 'community', id, `${file}: community`, problems) ?? []);
  const facts = picks.facts.flatMap((id) => find(tables, 'facts', id, `${file}: facts`, problems) ?? []);
  stopOn(problems);
  return { community, facts };
}
