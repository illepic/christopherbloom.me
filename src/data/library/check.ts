/**
 * Checks the résumé library, and that nothing private is on its way out.
 *
 *   bun src/data/library/check.ts [built folder…]
 *
 * 1. The library, the public résumé, the example and any private versions all hold together.
 * 2. No contact detail, text or id from the private files is in a file git tracks or would add.
 * 3. The same for each built folder named.
 *
 * It names the file and the kind of thing it found, and never prints the value. Without the
 * private files (a fresh clone, or the machine that deploys the site) there is nothing to look
 * for, and only the first check does any work.
 *
 * The text inside a PDF is drawn glyph by glyph and cannot be searched this way. Its links can,
 * and the résumé always links the email and phone.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { inflateSync } from 'node:zlib';
import { parse } from 'yaml';
import { assemble, assembleHome, buildLibrary } from './assemble';
import { privateSources, readContact, readVersions } from './versions';

const PUBLIC = 'src/data/library';
const SKIP = new Set(['.woff', '.woff2', '.ttf', '.otf', '.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.ico']);
/** Shorter texts, such as "30+" or one word, turn up by chance. */
const LONG_ENOUGH = 16;

const open = (file: string) => ({ file, text: readFileSync(file, 'utf8') });

/** Undo the ways HTML, scripts and links write a character. */
const decode = (text: string) =>
  text
    .replace(/&#x([0-9a-f]{1,6});|\\u([0-9a-f]{4})|%([0-7][0-9a-f])/gi, (_, a, b, c) => String.fromCodePoint(parseInt(a ?? b ?? c, 16) % 0x110000))
    .replace(/&#(\d{1,6});/g, (_, code) => String.fromCodePoint(Number(code) % 0x110000))
    .replace(/&(amp|quot|apos|lt|gt|nbsp);/g, ' ');

/** Letters and digits only, so quotes, line breaks and markup between words do not hide a match. */
const squash = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

/** The readable parts of a PDF: its objects, and its compressed streams opened up. */
function pdfText(bytes: Buffer) {
  const raw = bytes.toString('latin1');
  const parts = [raw];
  for (const match of raw.matchAll(/stream\r?\n/g)) {
    const start = match.index + match[0].length;
    const end = raw.indexOf('endstream', start);
    if (raw.slice(match.index - 3, match.index) === 'end' || end < 0) continue;
    try {
      parts.push(inflateSync(bytes.subarray(start, end)).toString('latin1'));
    } catch {
      // Not a compressed stream.
    }
  }
  return parts.join('\n');
}

const textOf = (file: string) => {
  const bytes = readFileSync(file);
  return decode(extname(file) === '.pdf' ? pdfText(bytes) : bytes.toString('utf8'));
};

/** Every key and text in a parsed YAML file, with the place it sits. */
function* strings(value: unknown, at: string[] = []): Generator<{ at: string; text: string }> {
  if (typeof value === 'string') yield { at: at.join(' > '), text: value };
  else if (value && typeof value === 'object') {
    for (const [key, inner] of Object.entries(value)) {
      if (!Array.isArray(value)) yield { at: [...at, key].join(' > '), text: key };
      yield* strings(inner, Array.isArray(value) ? at : [...at, key]);
    }
  }
}

type Secret = { what: string; isIn: (text: string, squashed: string) => boolean };

/** What to look for. */
function secrets(): Secret[] {
  const { library, contact, versions } = privateSources();
  const found: Secret[] = [];

  const details = readContact(contact);
  if (details) {
    const email = details.email.toLowerCase();
    found.push({ what: 'the private email', isIn: (text) => text.toLowerCase().includes(email) });
    // The last ten digits, with up to three other characters between them.
    const digits = details.phone?.replace(/\D/g, '').slice(-10);
    if (digits && digits.length >= 7) {
      const phone = new RegExp([...digits].join('[^0-9a-zA-Z]{0,3}'));
      found.push({ what: 'the private phone number', isIn: (text) => phone.test(text) });
    }
  }

  // Versions name public pieces too, so anything the public library says is left out.
  const isPublic = squash(readdirSync(PUBLIC).filter((file) => file.endsWith('.yaml')).map((file) => open(`${PUBLIC}/${file}`).text).join('\n'));
  for (const source of [library, ...versions.map((version) => version.source)]) {
    if (!source) continue;
    for (const { at, text } of strings(parse(source.text, { schema: 'failsafe' }))) {
      const squashed = squash(text);
      if (squashed.length < LONG_ENOUGH || isPublic.includes(squashed)) continue;
      found.push({ what: `private text (${source.file}: ${at})`, isIn: (_, all) => all.includes(squashed) });
    }
  }
  return found;
}

function search(files: string[], wanted: Secret[]) {
  return files
    .filter((file) => existsSync(file) && statSync(file).isFile() && !SKIP.has(extname(file)))
    .flatMap((file) => {
      const text = textOf(file);
      const squashed = squash(text);
      return wanted.filter(({ isIn }) => isIn(text, squashed)).map(({ what }) => `${file}: has ${what}`);
    });
}

const filesIn = (folder: string) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));

try {
  const library = buildLibrary(open(`${PUBLIC}/library.yaml`));
  const base = open(`${PUBLIC}/public.yaml`);
  assemble(library, base);
  assemble(library, open(`${PUBLIC}/example.yaml`), base);
  assembleHome(library, open(`${PUBLIC}/home.yaml`));
  const versions = readVersions();
  console.log(`pass  the library, the public résumé, the example and ${versions.length} private version${versions.length === 1 ? '' : 's'}`);

  const wanted = secrets();
  const places: [string, string[]][] = process.argv.slice(2).map((folder) => [folder, filesIn(folder)]);
  if (wanted.length === 0) {
    console.log('pass  no private files here, so nothing private to look for');
  } else {
    const listed = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' });
    places.unshift(['files git has or would add', listed.split('\0').filter(Boolean)]);
    for (const [place, files] of places) {
      const leaks = search(files, wanted);
      if (leaks.length > 0) process.exitCode = 1;
      console.log(leaks.length > 0 ? `FAIL  ${place}\n${leaks.map((leak) => `  - ${leak}`).join('\n')}` : `pass  nothing private in ${place} (${files.length} files)`);
    }
  }
} catch (error) {
  console.error(`FAIL  ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
}
