/**
 * The résumé as data: the public version, put together from the YAML files in ./library.
 * The site's /resume page and its PDF render from this. To change what it says, edit the YAML;
 * the README there explains how. Versions for a specific audience are kept out of git, and
 * `library/versions.ts` reads them.
 */
import homeText from './library/home.yaml?raw';
import libraryText from './library/library.yaml?raw';
import publicText from './library/public.yaml?raw';
import { assemble, assembleHome, assembleWork, buildLibrary } from './library/assemble';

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
  /** The employer, or my own projects. */
  where: { id: string; label: string };
  /** The name to show: the employer's, unless the piece has its own. */
  place: string;
  period?: string;
  areas: { id: string; label: string }[];
  outcome: { headline: string; text: string };
  problem?: string;
  role: string;
  approach?: string;
  /** A left-to-right flow, drawn as chips. */
  flow?: string[];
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
const library = buildLibrary({ file: 'src/data/library/library.yaml', text: libraryText });

export const base: Resume = assemble(library, { file: 'src/data/library/public.yaml', text: publicText });

/** Every piece of work, for /work and the case studies on the home page. */
export const work: WorkPiece[] = assembleWork(library);

/**
 * What the home page shows from the library: the full list of talks, podcasts, writing and
 * mentoring (the résumé carries a short one), and the figures under the hero.
 */
export const { community, facts } = assembleHome(library, { file: 'src/data/library/home.yaml', text: homeText });
