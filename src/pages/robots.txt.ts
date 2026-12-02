import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../lib/site-config';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const siteBase = (site?.toString() ?? SITE_CONFIG.siteUrl).replace(/\/$/, '');

  const content = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /404',
    '',
    `Sitemap: ${siteBase}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
