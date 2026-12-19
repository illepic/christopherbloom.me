/**
 * The PDF of a version for a specific audience, for the download button on its page.
 * It serves what `bun run pdf` last printed. Like the page, it exists only when
 * RESUME_VARIANTS is set, so the deployed site never has it.
 */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { RESUME_PRIVATE_DIR, RESUME_VARIANTS } from 'astro:env/server';
import { pdfName } from '../../consts';

const fileOf = (version: string) => `${RESUME_PRIVATE_DIR}/pdf/${pdfName(version)}`;

export const getStaticPaths = (async () =>
  RESUME_VARIANTS
    ? (await getCollection('versions', ({ id }) => existsSync(fileOf(id)))).map(({ id }) => ({ params: { variant: id } }))
    : []) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) =>
  new Response(new Uint8Array(await readFile(fileOf(params.variant!))), { headers: { 'Content-Type': 'application/pdf' } });
