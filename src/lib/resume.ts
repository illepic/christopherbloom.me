/**
 * A version of the résumé as its components show it: the rows a file in `src/data/resumes` lists,
 * looked up in the collections and put in order.
 */
import { getCollection, getEntries, getEntry, type CollectionEntry } from 'astro:content';

export type Link = { label: string; href: string };

/** A block of related work, shown beside a box of the technologies it used. */
export type Work = {
  label?: string;
  bullets: string[];
  /** Most important first. The sheets show as many as fit beside the text; a narrow screen shows them all. */
  tech: string[];
};

export type Job = {
  org: string;
  place?: string;
  period: string;
  /** A few words on what the organization is, shown beside its name. */
  about?: string;
  roles: { title: string; period?: string }[];
  work: Work[];
};

export type Resume = {
  name: string;
  /** Short role line under the name. */
  headline: string;
  tagline: string;
  location: string;
  /** Private contact details. Empty on the public version. */
  email?: string;
  phone?: string;
  links: Link[];
  summary: string[];
  /** The short list in the box beside the summary. */
  strengths: string[];
  /** Figures in the band under the summary: four in one row, or six in two. */
  highlights: { value: string; text: string }[];
  experience: Job[];
  earlier: { org: string; title: string; period: string; note?: string }[];
  projects: { name: string; link?: Link; text: string; tech: string[] }[];
  community: { label: string; text: string }[];
  education: string[];
  nonprofit: string[];
  /** How many Letter pages the résumé should fill. */
  pages: number;
};

type Role = CollectionEntry<'roles'>['data'];

export const years = (start: number, end?: number) => (end === start ? `${start}` : `${start} to ${end ?? 'present'}`);

/** The titles held at a job, newest first. */
const rolesAt = async (job: string) =>
  (await getCollection('roles', ({ data }) => data.job.id === job)).map(({ data }) => data).sort((a, b) => b.start - a.start);

/** A job's years run from its first role to its last. */
const jobYears = (roles: Role[]) =>
  years(roles.at(-1)!.start, roles.some(({ end }) => end === undefined) ? undefined : Math.max(...roles.map(({ end }) => end!)));

type Version = CollectionEntry<'resumes' | 'versions'>;
type Table = 'summaries' | 'strengths' | 'facts' | 'duties' | 'community';

const techNames = async (refs: Version['data']['projects'][number]['tech']) => (await getEntries(refs)).map(({ data }) => data.name);

/** The rows a list names. A version can also write one out for itself, and that one is used as it is. */
const rows = <Name extends Table, Own extends object>(items: ({ collection: Name; id: string } | Own)[]) =>
  Promise.all(
    items.map(async (item): Promise<CollectionEntry<Name>['data'] | Own> => ('collection' in item ? (await getEntry(item.collection, item.id))!.data : item)),
  );

/** Put a version of the résumé together. */
export async function resumeFrom({ data: version }: Version): Promise<Resume> {
  const experience = version.jobs.map(async ({ job, org, sections }): Promise<Job> => {
    const [{ data }, roles] = await Promise.all([getEntry(job), rolesAt(job.id)]);
    return {
      org: org ?? data.org,
      place: data.place,
      about: data.about,
      period: jobYears(roles),
      // One role has the same years as the job.
      roles: roles.map(({ title, start, end }) => ({ title, period: roles.length > 1 ? years(start, end) : undefined })),
      work: await Promise.all(
        sections.map(async ({ title, duties, tech }) => ({
          label: title,
          bullets: (await rows(duties)).map(({ text }) => text),
          tech: await techNames(tech),
        })),
      ),
    };
  });

  const earlier = version.earlier.map(async (job) => {
    const [{ data }, roles] = await Promise.all([getEntry(job), rolesAt(job.id)]);
    return { org: data.org, title: roles.map(({ title }) => title).join(', '), period: jobYears(roles), note: data.summary };
  });

  // A project's name and link come from the piece of work its duty is about.
  const projects = version.projects.map(async ({ tech, ...project }) => {
    if (!('duty' in project)) return { ...project, tech: await techNames(tech) };
    const { text, work = [] } = (await getEntry(project.duty)).data;
    const { name, title, link } = (await getEntry(work[0])).data;
    return { name: name ?? title, link, text, tech: await techNames(tech) };
  });

  const [links, summaries, strengths, facts, community, education, nonprofit] = await Promise.all([
    getEntries(version.links),
    rows(version.summaries),
    rows(version.strengths),
    rows(version.facts),
    rows(version.community),
    getEntries(version.education),
    getEntries(version.nonprofit),
  ]);

  return {
    name: version.name,
    location: version.location,
    email: version.email,
    phone: version.phone,
    headline: version.headline,
    tagline: version.tagline,
    links: links.map(({ data }) => data),
    summary: summaries.map(({ text }) => text),
    strengths: strengths.map(({ label }) => label),
    highlights: facts.map(({ value, text }) => ({ value, text })),
    experience: await Promise.all(experience),
    earlier: await Promise.all(earlier),
    projects: await Promise.all(projects),
    community: community.map(({ label, text }) => ({ label, text })),
    education: education.map(({ data }) => `${data.degree}, ${data.school}`),
    nonprofit: nonprofit.map(({ data }) => `${data.role}, ${data.org}`),
    pages: version.pages,
  };
}

/** The public résumé, which the home page also takes its career from. */
export async function publicResume() {
  const version = await getEntry('resumes', 'public');
  if (!version) throw new Error('src/data/resumes/public.yaml is missing');
  return resumeFrom(version);
}
