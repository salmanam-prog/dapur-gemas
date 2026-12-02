/**
 * Menghasilkan slug URL yang aman, rapi, dan konsisten dari teks bahasa Indonesia.
 */
export function slugify(input: string): string {
  const normalized = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  return normalized || 'artikel';
}

/**
 * Memastikan slug tidak bentrok dengan slug lain yang sudah ada.
 */
export function ensureUniqueSlug(candidate: string, usedSlugs: Set<string>): string {
  const baseSlug = slugify(candidate);
  let uniqueSlug = baseSlug;
  let counter = 2;

  while (usedSlugs.has(uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  usedSlugs.add(uniqueSlug);
  return uniqueSlug;
}
