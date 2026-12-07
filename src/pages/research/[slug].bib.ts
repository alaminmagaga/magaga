import type { APIRoute, GetStaticPaths } from 'astro';
import { getResearch } from '@/lib/content';

/** BibTeX downloads, generated only for published work that has a `bibtex` field. */
export const getStaticPaths: GetStaticPaths = async () => {
  const all = await getResearch();
  return all
    .filter((e) => e.data.published && e.data.bibtex)
    .map((e) => ({ params: { slug: e.id }, props: { bibtex: e.data.bibtex } }));
};

export const GET: APIRoute = ({ props }) =>
  new Response(String(props.bibtex).trim() + '\n', {
    headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' },
  });
