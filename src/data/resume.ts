/**
 * What the site shows from its data: the public résumé, every piece of work, and the home page's
 * figures and speaking list. The facts are rows in ./tables, ./resumes and ./pages pick from them,
 * and the README here explains both. Versions of the résumé for a specific audience are kept out of
 * git, and `library/versions.ts` reads them.
 */
import { assembleHome, assembleResume, assembleWork, readTables } from './library/assemble';
import homeText from './pages/home.yaml?raw';
import publicText from './resumes/public.yaml?raw';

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

/** A feature or project and what came of it, for /work. */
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
  /** How many Letter pages the résumé should fill. Two unless set. */
  pages?: number;
};

// Only the public files are read here, so a version that asks for a private piece cannot build on any machine.
const files = import.meta.glob<string>('./tables/*.yaml', { query: '?raw', import: 'default', eager: true });
const data = readTables(Object.entries(files).map(([path, text]) => ({ file: path.replace('./', 'src/data/'), text })));

export const base: Resume = assembleResume(data, { file: 'src/data/resumes/public.yaml', text: publicText });

/** Every piece of work, for /work and the case studies on the home page. */
export const work: WorkPiece[] = assembleWork(data);

/**
 * What the home page picks for itself: the full list of talks, podcasts, writing and
 * mentoring (the résumé carries a short one), and the figures under the hero.
 */
export const { community, facts } = assembleHome(data, { file: 'src/data/pages/home.yaml', text: homeText });
