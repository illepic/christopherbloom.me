/**
 * Makes the two sizes of a picture that the Screenshot component loads.
 *
 *   bun run pictures <file> <name> [left,top,width,height]
 *
 * Writes `public/pictures/<name>-800.webp` and `-1600.webp`, and prints the size to put in the data.
 * The last argument cuts out a part of the file first, in its own pixels.
 */
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const [file, name, part] = process.argv.slice(2);
if (!file || !/^[a-z0-9-]+$/.test(name ?? '')) throw new Error('Usage: bun run pictures <file> <name> [left,top,width,height]');

const out = join(import.meta.dir, '..', 'public', 'pictures');
await mkdir(out, { recursive: true });

const [left, top, width, height] = (part ?? '').split(',').map(Number);
const picture = part ? sharp(file).extract({ left, top, width, height }) : sharp(file);

for (const size of [800, 1600]) {
  const made = await picture.clone().resize({ width: size }).webp({ quality: 80 }).toFile(join(out, `${name}-${size}.webp`));
  console.log(`${name}-${size}.webp  ${made.width}x${made.height}  ${Math.round(made.size / 1024)} KB`);
}
