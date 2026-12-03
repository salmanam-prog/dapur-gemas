import {
  Client,
  collectPaginatedAPI,
  extractNotionId,
  isFullBlock,
  isFullDatabase,
  isFullPage,
  type BlockObjectResponse,
  type PageObjectResponse,
  type RichTextItemResponse,
} from '@notionhq/client';
import { resolveCategory } from './categories';
import { DUMMY_ARTICLES } from './dummy-data';
import { cacheNotionImage } from './image-cache';
import { calculateReadingTime, extractPlainTextFromBlocks } from './reading-time';
import { SITE_CONFIG } from './site-config';
import { ensureUniqueSlug, slugify } from './slugify';
import type {
  Article,
  ArticleReference,
  ArticleStatus,
  NotionBlockNode,
  PaginatedResult,
  RichTextSegment,
  TocHeading,
} from './types';

export type DataSourceMode = 'notion' | 'dummy';

let cachedPublishedArticlesPromise: Promise<Article[]> | null = null;
let cachedAtMs = 0;
let lastResolvedMode: DataSourceMode | null = null;
let hasLoggedFallbackNotice = false;
const DEV_CACHE_TTL_MS = 5000;

function getEnvVar(name: string): string {
  const fromProcess = typeof process !== 'undefined' ? process.env?.[name] : undefined;
  if (fromProcess && fromProcess.trim()) {
    return fromProcess.trim();
  }
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const fromMeta = metaEnv?.[name];
  return fromMeta ? fromMeta.trim() : '';
}

export function getNotionConfig(): {
  token: string;
  dataSourceId: string;
  databaseId: string;
  isConfigured: boolean;
} {
  const token = getEnvVar('NOTION_TOKEN');
  const rawDataSourceId = getEnvVar('NOTION_DATA_SOURCE_ID');
  const rawDatabaseId = getEnvVar('NOTION_DATABASE_ID');

  const dataSourceId = rawDataSourceId
    ? (extractNotionId(rawDataSourceId) ?? rawDataSourceId)
    : '';
  const databaseId = rawDatabaseId
    ? (extractNotionId(rawDatabaseId) ?? rawDatabaseId)
    : '';

  return {
    token,
    dataSourceId,
    databaseId,
    isConfigured: Boolean(token && (dataSourceId || databaseId)),
  };
}

export function getDataSourceMode(): DataSourceMode {
  if (lastResolvedMode) return lastResolvedMode;
  return getNotionConfig().isConfigured ? 'notion' : 'dummy';
}

function mapRichText(items: RichTextItemResponse[] | undefined): RichTextSegment[] {
  if (!items || items.length === 0) return [];
  return items.map((item) => ({
    plainText: item.plain_text ?? '',
    href: sanitizeUrl(item.href),
    annotations: {
      bold: item.annotations?.bold ?? false,
      italic: item.annotations?.italic ?? false,
      strikethrough: item.annotations?.strikethrough ?? false,
      underline: item.annotations?.underline ?? false,
      code: item.annotations?.code ?? false,
      color: item.annotations?.color ?? 'default',
    },
  }));
}

function richTextPlain(items: RichTextItemResponse[] | undefined): string {
  if (!items || items.length === 0) return '';
  return items.map((item) => item.plain_text ?? '').join('').trim();
}

function sanitizeUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }
  return null;
}

type PageProperty = PageObjectResponse['properties'][string];

function getProperty(page: PageObjectResponse, names: string[]): PageProperty | undefined {
  for (const name of names) {
    if (name in page.properties) {
      return page.properties[name];
    }
  }
  const lowerMap = new Map(
    Object.entries(page.properties).map(([key, value]) => [key.toLowerCase(), value]),
  );
  for (const name of names) {
    const match = lowerMap.get(name.toLowerCase());
    if (match) return match;
  }
  return undefined;
}

function readTitleProperty(page: PageObjectResponse): string {
  const prop = getProperty(page, ['Title', 'Judul', 'Name']);
  if (prop?.type === 'title') {
    const value = richTextPlain(prop.title);
    if (value) return value;
  }
  // Fallback: cari properti bertipe title apa pun
  for (const anyProp of Object.values(page.properties)) {
    if (anyProp.type === 'title') {
      const value = richTextPlain(anyProp.title);
      if (value) return value;
    }
  }
  return 'Tanpa Judul';
}

function readRichTextProperty(page: PageObjectResponse, names: string[]): string {
  const prop = getProperty(page, names);
  if (prop?.type === 'rich_text') {
    return richTextPlain(prop.rich_text);
  }
  return '';
}

function readStatusProperty(page: PageObjectResponse): ArticleStatus {
  const prop = getProperty(page, ['Status']);
  let rawStatus = '';
  if (prop?.type === 'select') {
    rawStatus = prop.select?.name ?? '';
  } else if (prop?.type === 'status') {
    rawStatus = prop.status?.name ?? '';
  }
  return rawStatus.trim().toLowerCase() === 'published' ? 'Published' : 'Draft';
}

function readDateProperty(
  page: PageObjectResponse,
  names: string[],
  fallback: string | null = null,
): string | null {
  const prop = getProperty(page, names);
  if (prop?.type === 'date' && prop.date?.start) {
    return prop.date.start;
  }
  return fallback;
}

function readCategoryProperty(page: PageObjectResponse): string | null {
  const prop = getProperty(page, ['Category', 'Kategori']);
  if (prop?.type === 'select') {
    return prop.select?.name ?? null;
  }
  return null;
}

function readTagsProperty(page: PageObjectResponse): string[] {
  const prop = getProperty(page, ['Tags', 'Tag']);
  if (prop?.type === 'multi_select') {
    return prop.multi_select.map((item) => item.name.trim()).filter(Boolean);
  }
  return [];
}

function readCheckboxProperty(page: PageObjectResponse, names: string[]): boolean {
  const prop = getProperty(page, names);
  if (prop?.type === 'checkbox') {
    return prop.checkbox;
  }
  return false;
}

function readCoverUrl(page: PageObjectResponse): string | null {
  const prop = getProperty(page, ['Cover', 'Thumbnail', 'Image']);
  if (prop?.type === 'files' && prop.files.length > 0) {
    const firstFile = prop.files[0];
    if (firstFile?.type === 'file') {
      return firstFile.file.url;
    }
    if (firstFile?.type === 'external') {
      return firstFile.external.url;
    }
  }

  if (page.cover) {
    if (page.cover.type === 'file') {
      return page.cover.file.url;
    }
    if (page.cover.type === 'external') {
      return page.cover.external.url;
    }
  }

  return null;
}

function parseReferences(rawReferences: string): ArticleReference[] {
  if (!rawReferences.trim()) return [];
  const lines = rawReferences
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  return lines.map((line) => {
    const [rawTitle, rawUrl] = line.split('|').map((part) => part.trim());
    const cleanTitle = rawTitle || rawUrl || 'Referensi';
    const cleanUrl = rawUrl ? sanitizeUrl(rawUrl) : null;
    return {
      title: cleanTitle,
      url: cleanUrl,
    };
  });
}

async function resolveDataSourceId(
  notion: Client,
  config: ReturnType<typeof getNotionConfig>,
): Promise<string> {
  if (config.dataSourceId) {
    return config.dataSourceId;
  }

  const database = await notion.databases.retrieve({
    database_id: config.databaseId,
  });

  if (isFullDatabase(database) && database.data_sources.length > 0) {
    const firstDataSource = database.data_sources[0];
    if (firstDataSource?.id) {
      return firstDataSource.id;
    }
  }

  // Jika ID yang dimasukkan user sebenarnya sudah berupa data_source_id, kembalikan apa adanya
  return config.databaseId;
}

async function fetchBlockChildrenRecursive(
  notion: Client,
  blockId: string,
  usedHeadingIds: Set<string>,
  toc: TocHeading[],
  depth: number = 0,
): Promise<NotionBlockNode[]> {
  if (depth > 8) {
    return [];
  }

  const rawBlocks = await collectPaginatedAPI(notion.blocks.children.list, {
    block_id: blockId,
    page_size: 100,
  });

  const nodes: NotionBlockNode[] = [];

  for (const rawBlock of rawBlocks) {
    if (!isFullBlock(rawBlock) || rawBlock.in_trash) {
      continue;
    }

    const children = rawBlock.has_children
      ? await fetchBlockChildrenRecursive(notion, rawBlock.id, usedHeadingIds, toc, depth + 1)
      : [];

    const mapped = await mapNotionBlock(rawBlock, children, usedHeadingIds, toc);
    if (mapped) {
      nodes.push(mapped);
    }
  }

  return nodes;
}

async function mapNotionBlock(
  block: BlockObjectResponse,
  children: NotionBlockNode[],
  usedHeadingIds: Set<string>,
  toc: TocHeading[],
): Promise<NotionBlockNode | null> {
  switch (block.type) {
    case 'paragraph':
      return {
        id: block.id,
        type: 'paragraph',
        richText: mapRichText(block.paragraph.rich_text),
        children,
      };

    case 'heading_1': {
      const richText = mapRichText(block.heading_1.rich_text);
      const headingText = richText.map((s) => s.plainText).join('').trim();
      const headingId = ensureUniqueSlug(headingText || block.id, usedHeadingIds);
      return {
        id: block.id,
        type: 'heading_1',
        headingId,
        richText,
        children,
      };
    }

    case 'heading_2': {
      const richText = mapRichText(block.heading_2.rich_text);
      const headingText = richText.map((s) => s.plainText).join('').trim();
      const headingId = ensureUniqueSlug(headingText || block.id, usedHeadingIds);
      if (headingText) {
        toc.push({ id: headingId, text: headingText, level: 2 });
      }
      return {
        id: block.id,
        type: 'heading_2',
        headingId,
        richText,
        children,
      };
    }

    case 'heading_3': {
      const richText = mapRichText(block.heading_3.rich_text);
      const headingText = richText.map((s) => s.plainText).join('').trim();
      const headingId = ensureUniqueSlug(headingText || block.id, usedHeadingIds);
      if (headingText) {
        toc.push({ id: headingId, text: headingText, level: 3 });
      }
      return {
        id: block.id,
        type: 'heading_3',
        headingId,
        richText,
        children,
      };
    }

    case 'heading_4': {
      const richText = mapRichText(block.heading_4.rich_text);
      const headingText = richText.map((s) => s.plainText).join('').trim();
      const headingId = ensureUniqueSlug(headingText || block.id, usedHeadingIds);
      if (headingText) {
        toc.push({ id: headingId, text: headingText, level: 3 });
      }
      return {
        id: block.id,
        type: 'heading_3',
        headingId,
        richText,
        children,
      };
    }

    case 'bulleted_list_item':
      return {
        id: block.id,
        type: 'bulleted_list_item',
        richText: mapRichText(block.bulleted_list_item.rich_text),
        children,
      };

    case 'numbered_list_item':
      return {
        id: block.id,
        type: 'numbered_list_item',
        richText: mapRichText(block.numbered_list_item.rich_text),
        children,
      };

    case 'to_do':
      return {
        id: block.id,
        type: 'to_do',
        checked: block.to_do.checked,
        richText: mapRichText(block.to_do.rich_text),
        children,
      };

    case 'quote':
      return {
        id: block.id,
        type: 'quote',
        richText: mapRichText(block.quote.rich_text),
        children,
      };

    case 'callout': {
      const icon =
        block.callout.icon?.type === 'emoji' ? block.callout.icon.emoji : null;
      return {
        id: block.id,
        type: 'callout',
        icon,
        color: block.callout.color,
        richText: mapRichText(block.callout.rich_text),
        children,
      };
    }

    case 'code':
      return {
        id: block.id,
        type: 'code',
        language: block.code.language || 'plain text',
        richText: mapRichText(block.code.rich_text),
        caption: mapRichText(block.code.caption),
      };

    case 'image': {
      const imageUrl =
        block.image.type === 'file'
          ? block.image.file.url
          : block.image.external.url;
      const caption = mapRichText(block.image.caption);
      const captionText = caption.map((s) => s.plainText).join('').trim();
      const localPath = await cacheNotionImage(imageUrl, `block-${block.id}`);
      return {
        id: block.id,
        type: 'image',
        url: imageUrl,
        localPath,
        alt: captionText || 'Ilustrasi artikel edukasi Dapur Gemas',
        caption,
      };
    }

    case 'divider':
      return {
        id: block.id,
        type: 'divider',
      };

    case 'toggle':
      return {
        id: block.id,
        type: 'toggle',
        richText: mapRichText(block.toggle.rich_text),
        children,
      };

    default:
      return null;
  }
}

async function fetchArticlesFromNotion(): Promise<Article[]> {
  const config = getNotionConfig();
  if (!config.isConfigured) {
    lastResolvedMode = 'dummy';
    if (!hasLoggedFallbackNotice) {
      hasLoggedFallbackNotice = true;
      console.info(
        '[notion] NOTION_TOKEN atau NOTION_DATA_SOURCE_ID/NOTION_DATABASE_ID belum diisi. Memakai konten dummy.',
      );
    }
    return DUMMY_ARTICLES.filter((article) => article.status === 'Published');
  }

  try {
    const notion = new Client({ auth: config.token });
    const dataSourceId = await resolveDataSourceId(notion, config);

    let rows;
    try {
      rows = await collectPaginatedAPI(notion.dataSources.query, {
        data_source_id: dataSourceId,
        result_type: 'page',
        page_size: 100,
        sorts: [{ property: 'Date', direction: 'descending' }],
      });
    } catch {
      // Jika properti Date belum ada atau sort gagal, ambil tanpa sort lalu urutkan di aplikasi
      rows = await collectPaginatedAPI(notion.dataSources.query, {
        data_source_id: dataSourceId,
        result_type: 'page',
        page_size: 100,
      });
    }

    const pages = rows.filter(
      (row): row is PageObjectResponse => isFullPage(row) && !row.in_trash,
    );

    const usedSlugs = new Set<string>();
    const articles: Article[] = [];

    for (const page of pages) {
      const status = readStatusProperty(page);
      if (status !== 'Published') {
        continue;
      }

      const title = readTitleProperty(page);
      const rawSlug = readRichTextProperty(page, ['Slug']);
      const slug = ensureUniqueSlug(rawSlug || slugify(title), usedSlugs);

      const categoryInfo = resolveCategory(readCategoryProperty(page));
      const tags = readTagsProperty(page);
      const date = readDateProperty(page, ['Date', 'Tanggal'], page.created_time.slice(0, 10))!;
      const updated = readDateProperty(page, ['Updated', 'Diperbarui'], null);
      const featured = readCheckboxProperty(page, ['Featured', 'Unggulan']);
      const author =
        readRichTextProperty(page, ['Author', 'Penulis']) || SITE_CONFIG.defaultAuthor;
      const rawReferences = readRichTextProperty(page, ['References', 'Referensi']);
      const references = parseReferences(rawReferences);

      const coverUrl = readCoverUrl(page);
      const coverPath = await cacheNotionImage(coverUrl, `cover-${page.id}`);

      const usedHeadingIds = new Set<string>();
      const toc: TocHeading[] = [];
      const blocks = await fetchBlockChildrenRecursive(notion, page.id, usedHeadingIds, toc);

      const { wordCount, readingTimeMinutes, plainText } = calculateReadingTime(blocks);
      const rawExcerpt = readRichTextProperty(page, ['Excerpt', 'Ringkasan']);
      const fallbackExcerpt = plainText
        ? plainText.slice(0, 155).trim() + (plainText.length > 155 ? '…' : '')
        : `Artikel edukasi ${categoryInfo.name} di Dapur Gemas.`;
      const excerpt = rawExcerpt || fallbackExcerpt;

      articles.push({
        id: page.id,
        title,
        slug,
        status,
        date,
        updated,
        category: categoryInfo.name,
        categorySlug: categoryInfo.slug,
        tags,
        excerpt,
        coverUrl,
        coverPath,
        coverAlt: `Ilustrasi untuk artikel ${title}`,
        featured,
        author,
        references,
        blocks,
        toc,
        readingTimeMinutes,
        wordCount,
        plainTextExcerpt: extractPlainTextFromBlocks(blocks).slice(0, 500),
        isDummy: false,
      });
    }

    articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    lastResolvedMode = 'notion';
    return articles;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(
      `[notion] Gagal mengambil data dari Notion (${message}). Mengaktifkan mode fallback dummy agar website tetap berjalan.`,
    );
    lastResolvedMode = 'dummy';
    return DUMMY_ARTICLES.filter((article) => article.status === 'Published');
  }
}

/**
 * Mengambil seluruh artikel berstatus Published.
 * Saat production build, hasil di-cache selama proses build berlangsung.
 * Saat mode development (localhost), cache disegarkan otomatis tiap beberapa detik
 * agar artikel baru di Notion langsung muncul saat halaman di-refresh.
 */
export async function getAllPublishedArticles(): Promise<Article[]> {
  const isDev = Boolean(
    (import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV,
  );
  const now = Date.now();
  const isDevCacheExpired = isDev && now - cachedAtMs > DEV_CACHE_TTL_MS;

  if (!cachedPublishedArticlesPromise || isDevCacheExpired) {
    cachedAtMs = now;
    cachedPublishedArticlesPromise = fetchArticlesFromNotion();
  }
  const articles = await cachedPublishedArticlesPromise;
  return articles.filter((article) => article.status === 'Published');
}

export function resetNotionCacheForTesting(): void {
  cachedPublishedArticlesPromise = null;
  lastResolvedMode = null;
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const articles = await getAllPublishedArticles();
  return articles.find((article) => article.slug === slug);
}

export async function getFeaturedArticles(limit?: number): Promise<Article[]> {
  const articles = await getAllPublishedArticles();
  const featured = articles.filter((article) => article.featured);
  return typeof limit === 'number' ? featured.slice(0, limit) : featured;
}

export async function getLatestArticles(limit: number = 3): Promise<Article[]> {
  const articles = await getAllPublishedArticles();
  return articles.slice(0, limit);
}

export async function getArticlesByCategory(categorySlug: string): Promise<Article[]> {
  const articles = await getAllPublishedArticles();
  return articles.filter((article) => article.categorySlug === categorySlug);
}

export function paginateItems<T>(
  items: T[],
  page: number = 1,
  pageSize: number = SITE_CONFIG.blog.pageSize,
): PaginatedResult<T> {
  const safePageSize = Math.max(1, pageSize);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * safePageSize;
  const sliced = items.slice(startIndex, startIndex + safePageSize);

  return {
    items: sliced,
    currentPage,
    totalPages,
    totalItems,
    pageSize: safePageSize,
    hasPrevPage: currentPage > 1,
    hasNextPage: currentPage < totalPages,
    prevPage: currentPage > 1 ? currentPage - 1 : null,
    nextPage: currentPage < totalPages ? currentPage + 1 : null,
  };
}
