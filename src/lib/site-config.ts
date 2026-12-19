/**
 * Konfigurasi terpusat Dapur Gemas.
 * Nilai kontak dan media sosial yang masih kosong akan otomatis disembunyikan di UI
 * agar tidak menampilkan tautan mati.
 */

export const SITE_CONFIG = {
  brandName: 'Dapur Gemas',
  tagline: 'Media Edukasi MPASI & Parenting',
  siteUrl: 'https://dapur-gemas-nine.vercel.app',
  defaultLocale: 'id-ID',
  defaultAuthor: 'Tim Editorial Dapur Gemas',
  defaultDescription:
    'Temukan panduan MPASI, informasi nutrisi bayi, inspirasi resep, dan tips parenting untuk menemani perjalanan tumbuh kembang si kecil.',
  /**
   * Kontak & Media Sosial Resmi Dapur Gemas
   * Kosongkan string ('') jika belum tersedia agar tombol tidak ditampilkan.
   */
  contact: {
    email: 'dapurgemasgemas@gmail.com', // Contoh: 'halo@dapurgemas.id'
    whatsappNumber: '62895422618744', // Contoh: '6281234567890' (format internasional tanpa +)
    tiktokUrl: 'https://www.tiktok.com/@dapurgemas',
    tiktokHandle: '@dapurgemas',
    tiktokShopUrl: 'https://vt.tokopedia.com/t/ZSssToGs4',
  },
  blog: {
    pageSize: 6,
    wordsPerMinute: 200,
    maxRelatedArticles: 3,
  },
  analytics: {
    gaMeasurementId: '', // 'G-PH9EB2P3LE`'
  },
  fallbackCoverPath: '/images/placeholder-cover.svg',
} as const;
