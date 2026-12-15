/**
 * Turns the YAML library into résumés. Everything here takes text and returns data, with no
 * file access, because Storybook also runs it in the browser.
 *
 * A mistake in the YAML stops the build with the file and the id. Each step collects all of
 * its problems first, so one run shows them together.
 */
import { parseDocument } from 'yaml';
import type { z } from 'astro/zod';
import type { Resume, Work, WorkPiece } from '../resume';
import { homeSchema, librarySchema, versionSchema } from './schema';

/** A YAML file: its path, for messages, and what is in it. */
export type Source = { file: string; text: string };

type LibraryFile = z.output<typeof librarySchema>;
type Piece<Section extends Exclude<keyof LibraryFile, 'person'>> = NonNullable<LibraryFile[Section]>[string];

/** The texts that can have several wordings. */
type Texts = Map<string, Map<string, string>>;

/** What messages call one item of each kind. */
const NOUN = {
  links: 'link',
  summary: 'summary paragraph',
  strengths: 'strength',
  facts: 'fact',
  jobs: 'job',
  areas: 'area',
  work: 'piece of work',
  blocks: 'block',
  duties: 'duty',
  tech: 'technology list',
  projects: 'project',
  community: 'community row',
  earlier: 'earlier job',
  education: 'education line',
  nonprofit: 'nonprofit line',
};
type Kind = keyof typeof NOUN;

export type Library = {
  person: { name: string; location: string };
  links: Map<string, Piece<'links'>>;
  strengths: Map<string, string>;
  facts: Map<string, Piece<'facts'>>;
  jobs: Map<string, Piece<'jobs'>>;
  areas: Map<string, string>;
  work: Map<string, Piece<'work'>>;
  /** Duties as references; technologies as a list, or the id of one. */
  blocks: Map<string, { job: string; title?: string; duties: string[]; tech: string | string[] }>;
  tech: Map<string, string[]>;
  projects: Map<string, Omit<Resume['projects'][number], 'text'>>;
  community: Map<string, { label: string }>;
  earlier: Map<string, Piece<'earlier'>>;
  education: Map<string, string>;
  nonprofit: Map<string, string>;
  texts: Record<'summary' | 'duties' | 'projects' | 'community', Texts>;
};

function stopOn(problems: string[]) {
  if (problems.length > 0) throw new Error(`Résumé library\n${problems.map((problem) => `  - ${problem}`).join('\n')}`);
}

/** Schema problems in plain words. Values are never repeated, because some of these files are private. */
function explain(issues: readonly z.core.$ZodIssue[], path: PropertyKey[] = []): string[] {
  return issues.flatMap((issue) => {
    const at = [...path, ...issue.path];
    const say = (text: string) => [[...at.map((key) => (typeof key === 'number' ? `item ${key + 1}` : String(key))), text].join(': ')];

    if (issue.code === 'unrecognized_keys') {
      return say(`no field is called ${issue.keys.map((key) => `"${key}"`).join(' or ')} here`);
    }
    if (issue.code === 'invalid_key') return say(issue.issues[0]?.message ?? issue.message);
    if (issue.code === 'invalid_union') {
      // Report on the alternative that has the right type, if one does.
      const close = issue.errors.find((errors) => !errors.some((error) => error.code === 'invalid_type' && error.path.length === 0));
      if (close) return explain(close, at);
      const missing = issue.errors.flat().some((error) => error.message.endsWith('received undefined'));
      return say(missing ? 'missing' : 'this is not a shape that fits here (see the README in src/data/library)');
    }
    return say(issue.message.endsWith('received undefined') ? 'missing' : issue.message);
  });
}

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

/** Look an id up, or note that it does not exist and which ones do. */
function find<Value>(from: Map<string, Value>, id: string, kind: Kind, where: string, problems: string[]): Value | undefined {
  const found = from.get(id);
  if (found === undefined) {
    problems.push(`${where}: no ${NOUN[kind]} has the id "${id}". There is: ${[...from.keys()].join(', ')}`);
  }
  return found;
}

/** The same for a text, where `ref` is `id` or `id/wording`. */
function findText(texts: Texts, ref: string, kind: Kind, where: string, problems: string[]): string {
  const [id, name] = ref.split('/');
  const named = find(texts, id, kind, where, problems);
  if (!named) return '';
  const text = name ? named.get(name) : [...named.values()][0];
  if (text === undefined) {
    problems.push(`${where}: the ${NOUN[kind]} "${id}" has no wording "${name}". There is: ${[...named.keys()].join(', ')}`);
  }
  return text ?? '';
}

/**
 * Read one or more library files as one library. A second file can add pieces, and add wordings
 * to the pieces of the first, but it cannot replace anything.
 */
export function buildLibrary(...sources: Source[]): Library {
  const problems: string[] = [];
  const definedAt = new Map<string, string>();
  const laterWordings: (() => void)[] = [];
  let person: Library['person'] | undefined;

  const library: Omit<Library, 'person'> = {
    links: new Map(),
    strengths: new Map(),
    facts: new Map(),
    jobs: new Map(),
    areas: new Map(),
    work: new Map(),
    blocks: new Map(),
    tech: new Map(),
    projects: new Map(),
    community: new Map(),
    earlier: new Map(),
    education: new Map(),
    nonprofit: new Map(),
    texts: { summary: new Map(), duties: new Map(), projects: new Map(), community: new Map() },
  };

  /** Ids are unique within their kind, across all files. */
  const isNew = (kind: Kind, id: string, where: string) => {
    const first = definedAt.get(`${kind} ${id}`);
    if (first) problems.push(`${where}: the ${NOUN[kind]} "${id}" is already written in ${first}`);
    else definedAt.set(`${kind} ${id}`, where);
    return !first;
  };

  const add = <Value>(into: Map<string, Value>, kind: Kind, id: string, value: Value, where: string) => {
    if (isNew(kind, id, where)) into.set(id, value);
  };

  const addText = (kind: keyof Library['texts'], ref: string, text: string | Record<string, string>, where: string) => {
    const texts = library.texts[kind];
    if (!ref.includes('/')) {
      add(texts, kind, ref, new Map(Object.entries(typeof text === 'string' ? { main: text } : text)), where);
      return;
    }
    const [id, name] = ref.split('/');
    if (typeof text !== 'string') {
      problems.push(`${where}: "${ref}" is one wording, so it takes one text`);
      return;
    }
    // The piece itself may come later in the file, so wordings wait until every piece is in.
    laterWordings.push(() => {
      const named = find(texts, id, kind, where, problems);
      if (named?.has(name)) problems.push(`${where}: the ${NOUN[kind]} "${id}" already has a wording "${name}"`);
      else named?.set(name, text);
    });
  };

  for (const source of sources) {
    const { file } = source;
    const data = read(source, librarySchema);

    if (data.person && person) problems.push(`${file}: person: already written in ${sources[0].file}`);
    person ??= data.person;

    for (const kind of ['strengths', 'education', 'nonprofit'] as const) {
      for (const [id, value] of Object.entries(data[kind] ?? {})) add(library[kind], kind, id, value, `${file}: ${kind}`);
    }
    for (const [id, value] of Object.entries(data.links ?? {})) add(library.links, 'links', id, value, `${file}: links`);
    for (const [id, value] of Object.entries(data.facts ?? {})) add(library.facts, 'facts', id, value, `${file}: facts`);
    for (const [id, value] of Object.entries(data.jobs ?? {})) add(library.jobs, 'jobs', id, value, `${file}: jobs`);
    for (const [id, value] of Object.entries(data.areas ?? {})) add(library.areas, 'areas', id, value, `${file}: areas`);
    for (const [id, piece] of Object.entries(data.work ?? {})) {
      const where = `${file}: work`;
      add(library.work, 'work', id, piece, where);
      // Its line is a duty, so a block or a version of the résumé can list the piece by its id.
      if (piece.line) addText('duties', id, piece.line, where);
      else if (piece.job) problems.push(`${where}: ${id}: needs a \`line\`, so the résumé can use it`);
    }
    for (const [id, value] of Object.entries(data.earlier ?? {})) add(library.earlier, 'earlier', id, value, `${file}: earlier`);
    for (const [ref, text] of Object.entries(data.summary ?? {})) addText('summary', ref, text, `${file}: summary`);

    for (const kind of ['projects', 'community'] as const) {
      const where = `${file}: ${kind}`;
      for (const [ref, piece] of Object.entries(data[kind] ?? {})) {
        if (typeof piece === 'string') {
          if (ref.includes('/')) addText(kind, ref, piece, where);
          else problems.push(`${where}: ${ref}: needs its fields, not only a text`);
        } else if (ref.includes('/')) {
          problems.push(`${where}: "${ref}" is one wording, so it takes one text`);
        } else {
          const { text, ...rest } = piece;
          if (!isNew(kind, ref, where)) continue;
          (library[kind] as Map<string, typeof rest>).set(ref, rest);
          library.texts[kind].set(ref, new Map(Object.entries(typeof text === 'string' ? { main: text } : text)));
        }
      }
    }

    for (const [id, block] of Object.entries(data.blocks ?? {})) {
      const where = `${file}: blocks: ${id}`;
      const duties = block.duties.map((duty) => {
        if (typeof duty === 'string') return duty;
        const [ref, text] = Object.entries(duty)[0];
        addText('duties', ref, text, where);
        return ref;
      });
      let { tech } = block;
      if (typeof tech !== 'string' && !Array.isArray(tech)) {
        const [techId, items] = Object.entries(tech)[0];
        add(library.tech, 'tech', techId, items, where);
        tech = techId;
      }
      add(library.blocks, 'blocks', id, { ...block, duties, tech }, `${file}: blocks`);
    }
  }

  for (const addWording of laterWordings) addWording();

  for (const [id, piece] of library.work) {
    const where = `${definedAt.get(`work ${id}`)}: ${id}`;
    if (piece.job) find(library.jobs, piece.job, 'jobs', `${where}: job`, problems);
    for (const area of piece.areas) find(library.areas, area, 'areas', `${where}: areas`, problems);
  }

  // Every block has to hold together, whether or not a version uses it.
  for (const [id, block] of library.blocks) {
    const where = `${definedAt.get(`blocks ${id}`)}: ${id}`;
    find(library.jobs, block.job, 'jobs', `${where}: job`, problems);
    for (const ref of block.duties) findText(library.texts.duties, ref, 'duties', `${where}: duties`, problems);
    if (typeof block.tech === 'string') find(library.tech, block.tech, 'tech', `${where}: tech`, problems);
  }

  if (!person) problems.push(`${sources.map(({ file }) => file).join(', ')}: person: missing`);
  stopOn(problems);
  return { person: person!, ...library };
}

/** Put a version together. Sections it leaves out come from `fallback`, the public résumé. */
export function assemble(library: Library, source: Source, fallback?: Source): Resume {
  const { file } = source;
  const version = { ...(fallback && read(fallback, versionSchema)), ...read(source, versionSchema) };
  const problems: string[] = [];

  /** The pieces a section lists, in its order. */
  const pick = <Item>(section: Exclude<keyof typeof version, 'headline' | 'tagline' | 'pages' | 'blocks'>, get: (ref: string, where: string) => Item) => {
    const refs = version[section];
    const where = `${file}: ${section}`;
    if (!refs) problems.push(`${where}: missing`);
    const listed = new Set<string>();
    return (refs ?? []).map((ref) => {
      if (listed.has(ref)) problems.push(`${where}: "${ref}" is listed twice`);
      listed.add(ref);
      return get(ref, where);
    });
  };
  const from = <Value>(pieces: Map<string, Value>, kind: Kind) => (id: string, where: string) =>
    find(pieces, id, kind, where, problems) as Value;

  const experience = new Map<string, Resume['experience'][number]>();
  const usedBlocks = new Set<string>();
  if (!version.blocks) problems.push(`${file}: blocks: missing`);
  for (const item of version.blocks ?? []) {
    const changes = typeof item === 'string' ? { block: item } : item;
    const where = `${file}: blocks`;
    const block = find(library.blocks, changes.block, 'blocks', where, problems);
    if (!block) continue;
    if (usedBlocks.has(changes.block)) problems.push(`${where}: "${changes.block}" is listed twice`);
    usedBlocks.add(changes.block);

    const { title, duties, tech } = { ...block, ...changes };
    const at = `${where}: ${changes.block}`;
    const work: Work = {
      label: title,
      bullets: duties.map((ref) => findText(library.texts.duties, ref, 'duties', `${at}: duties`, problems)),
      tech: typeof tech === 'string' ? (find(library.tech, tech, 'tech', `${at}: tech`, problems) ?? []) : tech,
    };
    // A job comes where its first block is listed, and holds all of its blocks.
    const job = experience.get(block.job);
    if (job) job.work.push(work);
    else experience.set(block.job, { ...library.jobs.get(block.job)!, work: [work] });
  }

  const resume: Resume = {
    ...library.person,
    headline: version.headline,
    tagline: version.tagline,
    links: pick('links', from(library.links, 'links')),
    summary: pick('summary', (ref, where) => findText(library.texts.summary, ref, 'summary', where, problems)),
    strengths: pick('strengths', from(library.strengths, 'strengths')),
    highlights: pick('facts', (id, where) => {
      const fact = find(library.facts, id, 'facts', where, problems);
      return { value: fact?.value ?? '', text: fact?.text ?? '' };
    }),
    experience: [...experience.values()],
    earlier: pick('earlier', from(library.earlier, 'earlier')),
    projects: pick('projects', (ref, where) => ({
      ...library.projects.get(ref.split('/')[0])!,
      text: findText(library.texts.projects, ref, 'projects', where, problems),
    })),
    community: pick('community', (ref, where) => communityRow(library, ref, where, problems)),
    education: pick('education', from(library.education, 'education')),
    nonprofit: pick('nonprofit', from(library.nonprofit, 'nonprofit')),
    ...(version.pages && { pages: version.pages }),
  };
  stopOn(problems);
  return resume;
}

/** Where a project of my own belongs, next to the employers. */
const OWN = { id: 'own', label: 'My own projects' };

/** Every piece of work, in the order it is written, with the names its ids stand for. */
export const assembleWork = (library: Library): WorkPiece[] =>
  [...library.work].map(([id, { job, place, areas, tech = [], line: _, ...piece }]) => {
    const where = job ? { id: job, label: library.jobs.get(job)!.org } : OWN;
    return {
      ...piece,
      id,
      where,
      place: place ?? where.label,
      areas: areas.map((area) => ({ id: area, label: library.areas.get(area)! })),
      tech,
    };
  });

function communityRow(library: Library, ref: string, where: string, problems: string[]): Resume['community'][number] {
  const text = findText(library.texts.community, ref, 'community', where, problems);
  return { label: library.community.get(ref.split('/')[0])?.label ?? '', text };
}

/** The pieces the home page picks for itself. */
export function assembleHome(library: Library, source: Source) {
  const { file } = source;
  const picks = read(source, homeSchema);
  const problems: string[] = [];
  const community = picks.community.map((ref) => communityRow(library, ref, `${file}: community`, problems));
  const facts = picks.facts.map((id) => find(library.facts, id, 'facts', `${file}: facts`, problems)!);
  stopOn(problems);
  return { community, facts };
}
