import type { APIRoute } from 'astro';
import { buildSearchIndex } from '../lib/search-index';

export const prerender = true;

export const GET: APIRoute = async () => {
  const items = await buildSearchIndex();
  return new Response(JSON.stringify(items), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
