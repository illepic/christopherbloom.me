/**
 * The folder with versions for a specific audience: `private/`, which git ignores, or the one
 * named by RESUME_PRIVATE_DIR in `.env` (see `.env.example`), which can be outside the project.
 *
 *   <name>.yaml     one version, shown at /resume/<name>/
 *   tables/         rows only those versions use, in files named like the public tables
 *   _contact.yaml   email and phone, shown on every one of those versions
 *   pdf/            what `bun run pdf` printed
 */
import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

// Astro, Bun and Node each treat .env differently, so it is read here.
const env = { ...(existsSync('.env') && parseEnv(readFileSync('.env', 'utf8'))), ...process.env };

/** Where the folder is, relative to the project. It does not have to exist, unless it was named. */
export const PRIVATE = env.RESUME_PRIVATE_DIR || 'private';

// Without this, a typing mistake would leave nothing to check the built site against.
if (env.RESUME_PRIVATE_DIR && !existsSync(PRIVATE)) {
  throw new Error('RESUME_PRIVATE_DIR names a folder that does not exist. Check .env.');
}

export const PRIVATE_PDFS = `${PRIVATE}/pdf`;

/** The file name of a version's PDF. */
export const pdfName = (slug: string) => `christopher-bloom-${slug}.pdf`;
