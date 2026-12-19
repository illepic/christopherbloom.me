/**
 * The pieces of work as their components show them: on the work page, as case studies and as side
 * projects. Each takes entries from the collections and adds the names their ids stand for.
 */
import { getEntries, getEntry, type CollectionEntry } from 'astro:content';
import { years, type Link } from './resume';

/** A feature or project and what came of it, for the work page. */
export type WorkPiece = {
  id: string;
  title: string;
  /** What it is called, where that is shorter than the title. */
  name: string;
  /** The employer, or my own projects. */
  where: { id: string; label: string };
  /** The name to show: the employer, or a client the title does not name. */
  place: string;
  period?: string;
  areas: { id: string; label: string }[];
  outcome: { headline: string; text: string };
  problem?: string;
  /** What I did on it. */
  contribution: string;
  approach?: string;
  /** A left-to-right flow, drawn as chips. */
  steps?: string[];
  /** The addresses of the sites, when the work was many of them. */
  sites?: string[];
  tech: string[];
  link?: Link;
};

export type Picture = NonNullable<CollectionEntry<'projects'>['data']['pictures']>[number];

/** A phrase in a paragraph that links somewhere. */
export type InlineLink = NonNullable<CollectionEntry<'projects'>['data']['links']>[number];

export type CaseStudy = {
  title: string;
  /** Where and when. */
  context: string;
  rows: { label: string; text: string }[];
  /** A left-to-right flow, drawn as chips. */
  flow?: string[];
  tags: string[];
  pictures?: Picture[];
  /** Buttons that lead to the work itself. */
  links?: Link[];
  /** Marks the most recent piece of work with a "New!" sticker. */
  fresh?: boolean;
};

export type SideProject = {
  name: string;
  /** One line above the name: what kind of thing it is. */
  kind: string;
  /** Where to see it. Left out when there is nothing public to point at. */
  link?: Link;
  text: string[];
  /** Phrases in the text that link somewhere, each at the first place it is said. */
  links?: InlineLink[];
  stack: string[];
  pictures?: Picture[];
  /** The larger projects get a full-width window. */
  featured?: boolean;
};

/** Where a project of my own belongs, next to the employers. */
const OWN = { id: 'own', label: 'My own projects' };

/** A piece of work, with the names its ids stand for. */
export async function workPiece({ id, data }: CollectionEntry<'work'>): Promise<WorkPiece> {
  const [job, client, areas, tech] = await Promise.all([
    data.job && getEntry(data.job),
    data.client && getEntry(data.client),
    getEntries(data.areas),
    getEntries(data.tech),
  ]);
  const where = job ? { id: job.id, label: job.data.org } : OWN;
  return {
    id,
    title: data.title,
    name: data.name ?? data.title,
    where,
    // The title names a client who can be named. The card has to say what the others are.
    place: client?.data.unnamed ? client.data.name : where.label,
    period: data.start === undefined ? undefined : years(data.start, data.end),
    areas: areas.map((area) => ({ id: area.id, label: area.data.label })),
    tech: tech.map((entry) => entry.data.name),
    problem: data.problem,
    contribution: data.contribution,
    approach: data.approach,
    steps: data.steps,
    sites: data.sites,
    outcome: data.outcome,
    link: data.link,
  };
}

/** A case study. One made from a piece of work shows that piece's words, so they are written once. */
export async function caseStudy({ data }: CollectionEntry<'cases'>): Promise<CaseStudy> {
  if (!('work' in data)) return data;
  const { work, ...extras } = data;
  const piece = await workPiece(await getEntry(work));
  const rows = [
    { label: 'Constraint', text: piece.problem },
    { label: 'My role', text: piece.contribution },
    { label: 'Approach', text: piece.approach },
    { label: 'Outcome', text: piece.outcome.text },
  ];
  return {
    title: piece.title,
    context: [piece.place, piece.period].filter(Boolean).join(' · '),
    rows: rows.filter((row): row is { label: string; text: string } => Boolean(row.text)),
    flow: piece.steps,
    tags: piece.tech,
    ...extras,
  };
}

/** A side project, with the name and link of its piece of work. */
export async function sideProject({ data: { work, ...project } }: CollectionEntry<'projects'>): Promise<SideProject> {
  const { name, title, link } = (await getEntry(work)).data;
  return { name: name ?? title, link, ...project };
}
