/**
 * The versions for a specific audience, read from the folder that private.ts describes. They are
 * never in git.
 *
 * These files are read from disk when a page is made. Importing them would let the bundler
 * copy their text into a build that never shows it.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import type { Resume } from '../resume';
import { assemble, buildLibrary, read, type Source } from './assemble';
import { PRIVATE } from './private';
import { contactSchema } from './schema';

const PUBLIC = 'src/data/library';

const open = (file: string): Source => ({ file, text: readFileSync(file, 'utf8') });
const openIfThere = (file: string) => (existsSync(file) ? open(file) : undefined);

/** Every file in the private folder that the library knows about. Any of them can be missing. */
export function privateSources() {
  const files = existsSync(PRIVATE) ? readdirSync(PRIVATE).sort() : [];
  return {
    library: openIfThere(`${PRIVATE}/_library.yaml`),
    contact: openIfThere(`${PRIVATE}/_contact.yaml`),
    versions: files
      .filter((file) => /\.ya?ml$/.test(file) && !file.startsWith('_'))
      .map((file) => ({ slug: file.replace(/\.ya?ml$/, ''), source: open(`${PRIVATE}/${file}`) })),
  };
}

/** The contact details, or nothing when there is no contact file. */
export const readContact = (source = privateSources().contact) => source && read(source, contactSchema, true);

/** Every private version, put together. */
export function readVersions(): { slug: string; resume: Resume }[] {
  const { library: extra, contact: contactFile, versions } = privateSources();
  if (versions.length === 0) return [];

  const library = buildLibrary(open(`${PUBLIC}/library.yaml`), ...(extra ? [extra] : []));
  const base = open(`${PUBLIC}/public.yaml`);
  const contact = readContact(contactFile);
  if (!contact) throw new Error(`Résumé library\n  - ${PRIVATE}/_contact.yaml: missing. It needs an email, and can have a phone.`);

  return versions.map(({ slug, source }) => ({ slug, resume: { ...assemble(library, source, base), ...contact } }));
}

/** The same for the site, which has these versions only when RESUME_VARIANTS=1. */
export const siteVersions = () => (process.env.RESUME_VARIANTS === '1' ? readVersions() : []);
