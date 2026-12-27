/**
 * The PDF of a version at a private address, for the download button on its page.
 * It serves what `bun run pdf` last printed, and exists only when RESUME_VARIANTS is set.
 */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { getCollection } from 'astro:content';
import { RESUME_PRIVATE_DIR, RESUME_VARIANTS } from 'astro:env/server';
import { pdfName } from '@consts';

const fileOf = (version: string) => `${RESUME_PRIVATE_DIR}/pdf/${pdfName(version)}`;

export const getStaticPaths = (async () =>
  RESUME_VARIANTS
    ? (await getCollection('versions', ({ id }) => existsSync(fileOf(id)))).flatMap(({ id, data }) => (data.code ? [{ params: { code: data.code }, props: { file: fileOf(id) } }] : []))
    : []) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props }) =>
  new Response(new Uint8Array(await readFile(props.file)), { headers: { 'Content-Type': 'application/pdf' } });
