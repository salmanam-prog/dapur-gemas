import type { Article } from './types';
import { SITE_CONFIG } from './site-config';

/**
 * Mengembalikan maksimal 3 artikel terkait yang berstatus Published:
 * 1. Prioritaskan artikel dengan Tags yang paling banyak beririsan.
 * 2. Jika masih kurang, lengkapi dengan artikel dari kategori yang sama.
 * 3. Jangan pernah menampilkan artikel yang sedang dibaca atau artikel Draft.
 */
export function getRelatedArticles(
  currentArticle: Article,
  allArticles: Article[],
  limit: number = SITE_CONFIG.blog.maxRelatedArticles,
): Article[] {
  const currentTags = new Set(currentArticle.tags.map((tag) => tag.toLowerCase()));

  const candidates = allArticles.filter(
    (article) => article.status === 'Published' && article.slug !== currentArticle.slug,
  );

  const scored = candidates.map((article) => {
    const sharedTagCount = article.tags.reduce(
      (count, tag) => (currentTags.has(tag.toLowerCase()) ? count + 1 : count),
      0,
    );
    const sameCategory = article.categorySlug === currentArticle.categorySlug ? 1 : 0;
    return {
      article,
      sharedTagCount,
      sameCategory,
    };
  });

  scored.sort((a, b) => {
    if (b.sharedTagCount !== a.sharedTagCount) {
      return b.sharedTagCount - a.sharedTagCount;
    }
    if (b.sameCategory !== a.sameCategory) {
      return b.sameCategory - a.sameCategory;
    }
    return new Date(b.article.date).getTime() - new Date(a.article.date).getTime();
  });

  // Ambil hanya yang memiliki kesamaan tag atau kategori sama terlebih dahulu
  const relevant = scored.filter((item) => item.sharedTagCount > 0 || item.sameCategory > 0);
  const chosen = relevant.slice(0, limit).map((item) => item.article);

  return chosen;
}
