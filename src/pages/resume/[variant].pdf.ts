/**
 * The PDF of a version for a specific audience, for the download button on its page.
 * Serves what `bun run pdf` last printed to `resumes/`. Like the page, it exists only
 * when RESUME_VARIANTS=1, so the deployed site never contains it.
 */
import { readdir, readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths } from 'astro';

const PREFIX = 'christopher-bloom-';

export const getStaticPaths = (async () => {
  if (process.env.RESUME_VARIANTS !== '1') return [];

  const files = await readdir('resumes').catch(() => [] as string[]);
  return files
    .filter((file) => file.startsWith(PREFIX) && file.endsWith('.pdf'))
    .map((file) => ({ params: { variant: file.slice(PREFIX.length, -'.pdf'.length) } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) =>
  new Response(new Uint8Array(await readFile(`resumes/${PREFIX}${params.variant}.pdf`)), {
    headers: { 'Content-Type': 'application/pdf' },
  });
