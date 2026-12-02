import { getAllPublishedArticles } from './notion';
import type { Article, SearchIndexItem } from './types';

export function mapArticleToSearchItem(article: Article): SearchIndexItem {
  return {
    id: article.id,
    title: article.title,
    slug: article.slug,
    category: article.category,
    categorySlug: article.categorySlug,
    tags: article.tags,
    excerpt: article.excerpt,
    date: article.date,
    readingTimeMinutes: article.readingTimeMinutes,
    coverPath: article.coverPath,
    coverAlt: article.coverAlt,
    featured: article.featured,
    contentSnippet: article.plainTextExcerpt,
  };
}

export async function buildSearchIndex(): Promise<SearchIndexItem[]> {
  const articles = await getAllPublishedArticles();
  return articles.map(mapArticleToSearchItem);
}
