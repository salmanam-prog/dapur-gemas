import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getAllPublishedArticles } from '../lib/notion';
import { SITE_CONFIG } from '../lib/site-config';

export const prerender = true;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const articles = await getAllPublishedArticles();
  const siteBase = site ?? SITE_CONFIG.siteUrl;

  return rss({
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.defaultDescription,
    site: siteBase,
    xmlns: {
      dc: 'http://purl.org/dc/elements/1.1/',
    },
    customData: '<language>id-ID</language>',
    items: articles.map((article) => ({
      title: article.title,
      pubDate: new Date(article.date),
      description: article.excerpt,
      link: `/blog/${article.slug}/`,
      categories: [article.category, ...article.tags],
      customData: article.author
        ? `<dc:creator>${escapeXml(article.author)}</dc:creator>`
        : undefined,
    })),
  });
};
