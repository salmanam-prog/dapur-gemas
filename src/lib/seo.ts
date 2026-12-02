import type { BreadcrumbItem } from '../components/Breadcrumbs.astro';
import { SITE_CONFIG } from './site-config';
import type { Article } from './types';

export type JsonLdObject = Record<string, unknown>;

export function toAbsoluteUrl(
  pathOrUrl: string,
  baseUrl: string = SITE_CONFIG.siteUrl,
): string {
  try {
    return new URL(pathOrUrl, baseUrl).toString();
  } catch {
    return baseUrl;
  }
}

export function truncateMetaDescription(text: string, maxLength: number = 160): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const cleanCut = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${cleanCut.trim()}…`;
}

export function buildOrganizationJsonLd(
  siteUrl: string = SITE_CONFIG.siteUrl,
): JsonLdObject {
  const sameAs: string[] = [];
  if (SITE_CONFIG.contact.instagramUrl.trim()) {
    sameAs.push(SITE_CONFIG.contact.instagramUrl.trim());
  }

  const org: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: toAbsoluteUrl('/favicon.svg', siteUrl),
    },
    description: SITE_CONFIG.defaultDescription,
  };

  if (sameAs.length > 0) {
    org.sameAs = sameAs;
  }

  return org;
}

export function buildWebSiteJsonLd(
  siteUrl: string = SITE_CONFIG.siteUrl,
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brandName,
    url: siteUrl,
    inLanguage: SITE_CONFIG.defaultLocale,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl.replace(/\/$/, '')}/blog?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  currentPageUrl: string,
  siteUrl: string = SITE_CONFIG.siteUrl,
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href ? toAbsoluteUrl(item.href, siteUrl) : currentPageUrl,
    })),
  };
}

export function buildBlogPostingJsonLd(
  article: Article,
  canonicalUrl: string,
  siteUrl: string = SITE_CONFIG.siteUrl,
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: truncateMetaDescription(article.excerpt, 160),
    datePublished: article.date,
    dateModified: article.updated || article.date,
    author: {
      '@type': 'Person',
      name: article.author || SITE_CONFIG.defaultAuthor,
    },
    image: [toAbsoluteUrl(article.coverPath, siteUrl)],
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl('/favicon.svg', siteUrl),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    articleSection: article.category,
    keywords: article.tags.join(', '),
    inLanguage: SITE_CONFIG.defaultLocale,
  };
}
