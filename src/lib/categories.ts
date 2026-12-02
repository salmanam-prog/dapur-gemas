import type { CategoryInfo, CategoryName, CategorySlug } from './types';

/**
 * Tepat 5 kategori resmi Dapur Gemas sesuai spesifikasi.
 */
export const CATEGORIES: readonly CategoryInfo[] = [
  {
    name: 'Panduan MPASI',
    slug: 'panduan-mpasi',
    description:
      'Dasar-dasar memulai MPASI, pengenalan tekstur bertahap, jadwal makan, dan kesiapan si kecil.',
    isHealthRelated: true,
  },
  {
    name: 'Nutrisi Bayi',
    slug: 'nutrisi-bayi',
    description:
      'Informasi gizi seimbang untuk bayi 6–24 bulan, mulai dari protein hewani, zat besi, hingga lemak sehat.',
    isHealthRelated: true,
  },
  {
    name: 'Resep MPASI',
    slug: 'resep-mpasi',
    description:
      'Inspirasi menu harian dan variasi olahan bergizi yang praktis disesuaikan dengan tahap usia bayi.',
    isHealthRelated: true,
  },
  {
    name: 'Parenting',
    slug: 'parenting',
    description:
      'Pendampingan orang tua menghadapi fase makan, GTM, dan membangun kebiasaan makan yang positif.',
    isHealthRelated: false,
  },
  {
    name: 'Tips Produk',
    slug: 'tips-produk',
    description:
      'Panduan memilih, membaca label, dan menyimpan makanan pendamping secara aman dan higienis.',
    isHealthRelated: false,
  },
] as const;

const CATEGORY_BY_SLUG = new Map<string, CategoryInfo>(
  CATEGORIES.map((category) => [category.slug, category]),
);

const CATEGORY_BY_NAME_LOWER = new Map<string, CategoryInfo>(
  CATEGORIES.map((category) => [category.name.toLowerCase(), category]),
);

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORY_BY_SLUG.get(slug.trim().toLowerCase());
}

export function getCategoryByName(name: string): CategoryInfo | undefined {
  return CATEGORY_BY_NAME_LOWER.get(name.trim().toLowerCase());
}

export function resolveCategory(rawCategory: string | null | undefined): CategoryInfo {
  if (rawCategory) {
    const trimmed = rawCategory.trim();
    const byName = getCategoryByName(trimmed);
    if (byName) return byName;

    const normalizedSlug = trimmed.toLowerCase().replace(/\s+/g, '-');
    const bySlug = getCategoryBySlug(normalizedSlug);
    if (bySlug) return bySlug;
  }
  return CATEGORIES[0];
}

export function isHealthCategory(categorySlug: CategorySlug | CategoryName): boolean {
  const bySlug = getCategoryBySlug(categorySlug);
  if (bySlug) return bySlug.isHealthRelated;
  const byName = getCategoryByName(categorySlug);
  return byName ? byName.isHealthRelated : false;
}
