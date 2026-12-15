/**
 * The PDF of a version for a specific audience, for the download button on its page.
 * Serves what `bun run pdf` last printed. Like the page, it exists only
 * when RESUME_VARIANTS=1, so the deployed site never contains it.
 */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths } from 'astro';
import { PRIVATE_PDFS, pdfName } from '../../data/library/private';
import { siteVersions } from '../../data/library/versions';

const fileOf = (slug: string) => `${PRIVATE_PDFS}/${pdfName(slug)}`;

export const getStaticPaths = (() =>
  siteVersions()
    .filter(({ slug }) => existsSync(fileOf(slug)))
    .map(({ slug }) => ({ params: { variant: slug } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) =>
  new Response(new Uint8Array(await readFile(fileOf(params.variant!))), {
    headers: { 'Content-Type': 'application/pdf' },
  });
