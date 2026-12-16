/**
 * The versions for a specific audience, read from the folder that private.ts describes. They are
 * never in git.
 *
 * These files are read from disk when a page is made. Importing them would let the bundler
 * copy their text into a build that never shows it.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import type { Resume } from '../resume';
import { assembleResume, read, readTables, type Source } from './assemble';
import { PRIVATE } from './private';
import { contactSchema } from './schema';

const PUBLIC = 'src/data';

const open = (file: string): Source => ({ file, text: readFileSync(file, 'utf8') });
const yamlIn = (folder: string) =>
  existsSync(folder)
    ? readdirSync(folder)
        .filter((file) => /\.ya?ml$/.test(file))
        .sort()
        .map((file) => open(`${folder}/${file}`))
    : [];

/** Every public file: the tables, and the files that pick from them. */
export const publicTables = () => yamlIn(`${PUBLIC}/tables`);
export const publicResume = (name: string) => open(`${PUBLIC}/resumes/${name}.yaml`);
export const homePage = () => open(`${PUBLIC}/pages/home.yaml`);

/** Every file in the private folder. Any of them can be missing. */
export function privateSources() {
  const contact = `${PRIVATE}/_contact.yaml`;
  return {
    tables: yamlIn(`${PRIVATE}/tables`),
    contact: existsSync(contact) ? open(contact) : undefined,
    versions: yamlIn(PRIVATE)
      .map((source) => ({ slug: source.file.replace(/^.*\/|\.ya?ml$/g, ''), source }))
      .filter(({ slug }) => !slug.startsWith('_')),
  };
}

/** The contact details, or nothing when there is no contact file. */
export const readContact = (source = privateSources().contact) => source && read(source, contactSchema, true);

/** Every private version, put together. */
export function readVersions(): { slug: string; resume: Resume }[] {
  const { tables, contact: contactFile, versions } = privateSources();
  if (versions.length === 0) return [];

  const data = readTables([...publicTables(), ...tables]);
  const base = publicResume('public');
  const contact = readContact(contactFile);
  if (!contact) throw new Error(`Site data\n  - ${PRIVATE}/_contact.yaml: missing. It needs an email, and can have a phone.`);

  return versions.map(({ slug, source }) => ({ slug, resume: { ...assembleResume(data, source, base), ...contact } }));
}

/** The same for the site, which has these versions only when RESUME_VARIANTS=1. */
export const siteVersions = () => (process.env.RESUME_VARIANTS === '1' ? readVersions() : []);
