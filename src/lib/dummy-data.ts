import { calculateReadingTime } from './reading-time';
import { SITE_CONFIG } from './site-config';
import { slugify } from './slugify';
import type { Article, NotionBlockNode, RichTextSegment, TocHeading } from './types';

function text(
  plainText: string,
  options: Partial<{
    href: string | null;
    bold: boolean;
    italic: boolean;
    strikethrough: boolean;
    underline: boolean;
    code: boolean;
    color: string;
  }> = {},
): RichTextSegment {
  return {
    plainText,
    href: options.href ?? null,
    annotations: {
      bold: options.bold ?? false,
      italic: options.italic ?? false,
      strikethrough: options.strikethrough ?? false,
      underline: options.underline ?? false,
      code: options.code ?? false,
      color: options.color ?? 'default',
    },
  };
}

function buildTocFromBlocks(blocks: NotionBlockNode[]): TocHeading[] {
  const toc: TocHeading[] = [];
  for (const block of blocks) {
    if (block.type === 'heading_2' || block.type === 'heading_3') {
      const headingText = block.richText.map((item) => item.plainText).join('').trim();
      if (headingText) {
        toc.push({
          id: block.headingId,
          text: headingText,
          level: block.type === 'heading_2' ? 2 : 3,
        });
      }
    }
    if ('children' in block && block.children.length > 0) {
      toc.push(...buildTocFromBlocks(block.children));
    }
  }
  return toc;
}

function createDummyArticle(
  input: Omit<
    Article,
    'toc' | 'readingTimeMinutes' | 'wordCount' | 'plainTextExcerpt' | 'isDummy'
  >,
): Article {
  const { wordCount, readingTimeMinutes, plainText } = calculateReadingTime(input.blocks);
  const toc = buildTocFromBlocks(input.blocks);

  return {
    ...input,
    toc,
    readingTimeMinutes,
    wordCount,
    plainTextExcerpt: plainText.slice(0, 500),
    isDummy: true,
  };
}

function heading(
  id: string,
  level: 2 | 3,
  content: string,
): Extract<NotionBlockNode, { type: 'heading_2' | 'heading_3' }> {
  return {
    id,
    type: level === 2 ? 'heading_2' : 'heading_3',
    headingId: slugify(content),
    richText: [text(content)],
    children: [],
  };
}

function paragraph(id: string, richText: RichTextSegment[]): NotionBlockNode {
  return {
    id,
    type: 'paragraph',
    richText,
    children: [],
  };
}

function bullet(
  id: string,
  richText: RichTextSegment[],
  children: NotionBlockNode[] = [],
): NotionBlockNode {
  return {
    id,
    type: 'bulleted_list_item',
    richText,
    children,
  };
}

function numbered(
  id: string,
  richText: RichTextSegment[],
  children: NotionBlockNode[] = [],
): NotionBlockNode {
  return {
    id,
    type: 'numbered_list_item',
    richText,
    children,
  };
}

function callout(id: string, icon: string, richText: RichTextSegment[]): NotionBlockNode {
  return {
    id,
    type: 'callout',
    icon,
    color: 'default_background',
    richText,
    children: [],
  };
}

function quote(id: string, richText: RichTextSegment[]): NotionBlockNode {
  return {
    id,
    type: 'quote',
    richText,
    children: [],
  };
}

function todo(id: string, checked: boolean, label: string): NotionBlockNode {
  return {
    id,
    type: 'to_do',
    checked,
    richText: [text(label)],
    children: [],
  };
}

export const DUMMY_ARTICLES: Article[] = [
  createDummyArticle({
    id: 'dummy-1',
    title: 'Panduan Memulai MPASI Usia 6 Bulan: Tanda Kesiapan dan Tekstur Awal',
    slug: 'panduan-memulai-mpasi-usia-6-bulan',
    status: 'Published',
    date: '2026-11-20',
    updated: '2026-11-25',
    category: 'Panduan MPASI',
    categorySlug: 'panduan-mpasi',
    tags: ['MPASI 6 Bulan', 'Tekstur MPASI', 'Tanda Kesiapan'],
    excerpt:
      'Mengenal tanda kesiapan bayi memulai Makanan Pendamping ASI pada usia 6 bulan serta langkah awal mengatur tekstur dan jadwal makan.',
    coverUrl: null,
    coverPath: SITE_CONFIG.fallbackCoverPath,
    coverAlt: 'Ilustrasi placeholder panduan memulai MPASI usia 6 bulan Dapur Gemas',
    featured: true,
    author: SITE_CONFIG.defaultAuthor,
    references: [
      {
        title: 'Ikatan Dokter Anak Indonesia (IDAI), Kemenkes RI, dan WHO — Panduan Praktik Pemberian Makan Bayi dan Anak (MPASI)',
        url: null,
      },
    ],
    blocks: [
      paragraph('d1-p1', [
        text(
          'Memasuki usia 6 bulan, kebutuhan energi dan zat gizi bayi mulai meningkat sehingga ASI saja perlu dilengkapi dengan Makanan Pendamping ASI (MPASI). ',
        ),
        text('Persiapan yang tenang dan bertahap', { bold: true }),
        text(
          ' membantu orang tua membangun rutinitas makan yang nyaman bagi si kecil.',
        ),
      ]),
      callout('d1-c1', '📝', [
        text('Catatan Dummy: ', { bold: true }),
        text(
          'Artikel ini adalah konten contoh (dummy) sebelum Notion CMS dihubungkan. Konsultasikan kesiapan makan bayi secara langsung dengan dokter anak atau tenaga kesehatan.',
        ),
      ]),
      heading('d1-h1', 2, 'Tanda Kesiapan Bayi Memulai MPASI'),
      paragraph('d1-p2', [
        text(
          'Selain usia yang genap 6 bulan, orang tua dapat mengamati beberapa tanda kesiapan fisik dan motorik berikut:',
        ),
      ]),
      bullet('d1-b1', [text('Kepala bayi sudah tegak dan mampu duduk dengan bantuan minimal.')]),
      bullet('d1-b2', [
        text('Menunjukkan ketertarikan saat melihat anggota keluarga makan, misalnya membuka mulut atau meraih sendok.'),
      ]),
      bullet('d1-b3', [
        text('Refleks menjulurkan lidah (extrusion reflex) mulai berkurang sehingga makanan tidak langsung didorong keluar.'),
      ]),
      heading('d1-h2', 2, 'Mengenal Tekstur Awal MPASI'),
      paragraph('d1-p3', [
        text(
          'Pada tahap awal usia 6 bulan, tekstur makanan umumnya dibuat lumat dan kental (puree/bubur saring) yang tidak terlalu encer agar padat gizi.',
        ),
      ]),
      heading('d1-h3', 3, 'Contoh Langkah Penyajian Praktis'),
      numbered('d1-n1', [
        text('Siapkan bahan segar yang terdiri dari karbohidrat, protein hewani, sayur, dan sumber lemak tambahan.'),
      ]),
      numbered('d1-n2', [
        text('Masak hingga matang sempurna, lalu haluskan sesuai usia dan kemampuan mengunyah bayi.'),
      ]),
      numbered('d1-n3', [
        text('Sajikan dalam porsi kecil terlebih dahulu (sekitar 2–3 sendok makan) sambil mengamati respons bayi.'),
      ]),
      {
        id: 'd1-img1',
        type: 'image',
        url: SITE_CONFIG.fallbackCoverPath,
        localPath: SITE_CONFIG.fallbackCoverPath,
        alt: 'Ilustrasi placeholder tekstur awal MPASI Dapur Gemas',
        caption: [text('Placeholder gambar artikel — ganti dengan foto asli saat mengisi Notion.')],
      },
      quote('d1-q1', [
        text(
          'Fokus awal MPASI bukan seberapa banyak makanan yang habis di piring, melainkan proses belajar mengenal rasa, tekstur, dan suasana makan yang menyenangkan.',
        ),
      ]),
    ],
  }),

  createDummyArticle({
    id: 'dummy-2',
    title: 'Mengenal Peran Protein Hewani dan Zat Besi dalam Menu Harian Bayi',
    slug: 'mengenal-protein-hewani-dan-zat-besi-bayi',
    status: 'Published',
    date: '2026-11-18',
    updated: null,
    category: 'Nutrisi Bayi',
    categorySlug: 'nutrisi-bayi',
    tags: ['Protein Hewani', 'Zat Besi', 'Nutrisi Bayi'],
    excerpt:
      'Memahami alasan pentingnya protein hewani dan sumber zat besi dalam menu MPASI harian serta contoh bahan makanan yang mudah ditemui.',
    coverUrl: null,
    coverPath: SITE_CONFIG.fallbackCoverPath,
    coverAlt: 'Ilustrasi placeholder nutrisi protein hewani dan zat besi Dapur Gemas',
    featured: true,
    author: SITE_CONFIG.defaultAuthor,
    references: [
      {
        title: 'Ikatan Dokter Anak Indonesia (IDAI) dan WHO — Panduan Kebutuhan Protein Hewani dan Zat Besi pada MPASI',
        url: null,
      },
    ],
    blocks: [
      paragraph('d2-p1', [
        text(
          'Di usia 6 bulan ke atas, cadangan zat besi bawaan bayi mulai menurun sementara kebutuhan tubuhnya terus bertambah. Oleh karena itu, bahan pangan kaya protein hewani dan zat besi menjadi bagian penting dalam menu MPASI.',
        ),
      ]),
      heading('d2-h1', 2, 'Mengapa Protein Hewani Penting Dikenalkan Sejak Awal?'),
      paragraph('d2-p2', [
        text(
          'Sumber protein hewani mengandung asam amino esensial lengkap serta zat besi heme yang lebih mudah diserap tubuh dibandingkan sumber nabati.',
        ),
      ]),
      bullet('d2-b1', [text('Daging sapi atau daging ayam giling'),], [
        bullet('d2-b1-1', [text('Mudah diolah menjadi kaldu, tim, atau suwiran halus sesuai usia.')]),
      ]),
      bullet('d2-b2', [text('Ikan segar berduri sedikit seperti salmon, kembung, atau lele')]),
      bullet('d2-b3', [text('Telur ayam atau telur puyuh yang dimasak matang sempurna')]),
      bullet('d2-b4', [text('Hati ayam sebagai salah satu bahan pangan sumber zat besi')]),
      heading('d2-h2', 2, 'Tips Memadukan Zat Besi dan Vitamin C'),
      paragraph('d2-p3', [
        text(
          'Menyajikan sumber zat besi bersama bahan kaya vitamin C—seperti tomat, brokoli, atau buah segar pada jam selingan—dapat membantu penyerapan zat besi secara alami.',
        ),
      ]),
      { id: 'd2-div', type: 'divider' },
      paragraph('d2-p4', [
        text('Untuk porsi harian yang sesuai kondisi masing-masing anak, orang tua disarankan berdiskusi dengan dokter anak atau ahli gizi.'),
      ]),
    ],
  }),

  createDummyArticle({
    id: 'dummy-3',
    title: 'Inspirasi Menu MPASI Harian: Variasi Olahan Ayam yang Praktis di Rumah',
    slug: 'inspirasi-menu-mpasi-variasi-olahan-ayam',
    status: 'Published',
    date: '2026-11-15',
    updated: null,
    category: 'Resep MPASI',
    categorySlug: 'resep-mpasi',
    tags: ['Resep MPASI', 'Olahan Ayam', 'Ide Menu Harian'],
    excerpt:
      'Tiga ide variasi olahan daging ayam untuk MPASI usia 6–12 bulan ke atas yang praktis disiapkan di dapur keluarga.',
    coverUrl: null,
    coverPath: SITE_CONFIG.fallbackCoverPath,
    coverAlt: 'Ilustrasi placeholder inspirasi resep MPASI olahan ayam Dapur Gemas',
    featured: false,
    author: SITE_CONFIG.defaultAuthor,
    references: [],
    blocks: [
      paragraph('d3-p1', [
        text(
          'Daging ayam adalah salah satu bahan protein yang paling mudah diolah menjadi berbagai tekstur MPASI, dari bubur halus hingga lauk tabur untuk anak yang sudah belajar makan nasi lembek.',
        ),
      ]),
      heading('d3-h1', 2, '1. Bubur Tim Ayam Wortel (Usia 6–8 Bulan)'),
      bullet('d3-b1', [text('Beras putih 30 gram, cuci bersih.')]),
      bullet('d3-b2', [text('Daging ayam giling 30 gram dan wortel parut secukupnya.')]),
      bullet('d3-b3', [text('Tambahkan sedikit minyak zaitun atau mentega tawar setelah matang.')]),
      heading('d3-h2', 2, '2. Nasi Tim Ayam Kecap Manis Alami (Usia 9–11 Bulan)'),
      paragraph('d3-p2', [
        text(
          'Untuk bayi usia 9–11 bulan, tekstur dapat dinaikkan menjadi nasi tim lembek atau cincangan halus agar bayi berlatih mengunyah.',
        ),
      ]),
      heading('d3-h3', 2, '3. Nasi Hangat dengan Lauk Tabur Praktis (Usia 12+ Bulan)'),
      paragraph('d3-p3', [
        text(
          'Saat jadwal orang tua sedang padat, nasi hangat atau bubur dapat dipadukan dengan sayur rebus dan taburan lauk kering berbahan ayam yang sudah terukur kebersihannya.',
        ),
      ]),
    ],
  }),

  createDummyArticle({
    id: 'dummy-4',
    title: 'Menghadapi Fase GTM dengan Tenang: Memahami Penyebab dan Pola Makan',
    slug: 'menghadapi-fase-gtm-dengan-tenang',
    status: 'Published',
    date: '2026-11-12',
    updated: null,
    category: 'Parenting',
    categorySlug: 'parenting',
    tags: ['GTM', 'Pola Makan', 'Parenting'],
    excerpt:
      'Gerakan Tutup Mulut (GTM) sering membuat orang tua cemas. Simak langkah tenang untuk mengevaluasi jadwal, suasana makan, dan kenyamanan si kecil.',
    coverUrl: null,
    coverPath: SITE_CONFIG.fallbackCoverPath,
    coverAlt: 'Ilustrasi placeholder mendampingi anak saat GTM Dapur Gemas',
    featured: false,
    author: SITE_CONFIG.defaultAuthor,
    references: [
      {
        title: 'Ikatan Dokter Anak Indonesia (IDAI) — Panduan Aturan Makan (Feeding Rules) untuk Anak',
        url: null,
      },
    ],
    blocks: [
      paragraph('d4-p1', [
        text(
          'Hampir setiap orang tua pernah menemui fase ketika anak menutup mulut, menolak sendok, atau hanya mau makan beberapa suap. Kondisi ini sering disebut GTM (Gerakan Tutup Mulut).',
        ),
      ]),
      heading('d4-h1', 2, 'Evaluasi Hal Dasar Sebelum Panik'),
      todo('d4-t1', true, 'Pastikan jarak antara susu/camilan dan makan utama cukup (sekitar 2–3 jam).'),
      todo('d4-t2', true, 'Batasi durasi makan maksimal 30 menit tanpa distraksi layar.'),
      todo('d4-t3', false, 'Amati apakah bayi sedang tumbuh gigi atau merasa tidak nyaman.'),
      heading('d4-h2', 2, 'Bangun Suasana Makan Tanpa Paksaan'),
      paragraph('d4-p2', [
        text(
          'Memaksa anak membuka mulut justru berisiko membuat waktu makan terasa menegangkan. Libatkan anak dengan membiarkannya memegang sendok sendiri atau mencicipi finger food sesuai usianya.',
        ),
      ]),
    ],
  }),

  createDummyArticle({
    id: 'dummy-5',
    title: 'Cara Membaca Label Produk Pendamping MPASI Sebelum Membeli',
    slug: 'cara-membaca-label-produk-pendamping-mpasi',
    status: 'Published',
    date: '2026-11-08',
    updated: null,
    category: 'Tips Produk',
    categorySlug: 'tips-produk',
    tags: ['Label Produk', 'Keamanan Pangan', 'Tips Produk'],
    excerpt:
      'Panduan memeriksa daftar komposisi, tanggal kedaluwarsa, izin edar, dan informasi alergen pada kemasan makanan pendamping anak.',
    coverUrl: null,
    coverPath: SITE_CONFIG.fallbackCoverPath,
    coverAlt: 'Ilustrasi placeholder cara membaca label produk Dapur Gemas',
    featured: false,
    author: SITE_CONFIG.defaultAuthor,
    references: [],
    blocks: [
      paragraph('d5-p1', [
        text(
          'Saat memilih produk pendamping makan anak seperti lauk kering, abon, atau kremesan, membaca label kemasan dengan teliti membantu orang tua mengambil keputusan yang lebih tenang.',
        ),
      ]),
      heading('d5-h1', 2, 'Poin Penting pada Kemasan'),
      numbered('d5-n1', [
        text('Daftar komposisi: '),
        text('bahan diurutkan dari persentase terbanyak hingga paling sedikit. Perhatikan kandungan gula, garam, serta bahan tambahan pangan.'),
      ]),
      numbered('d5-n2', [
        text('Informasi alergen: '),
        text('cek apakah produk mengandung susu, telur, ikan, kacang, atau kedelai.'),
      ]),
      numbered('d5-n3', [
        text('Izin edar dan tanggal kedaluwarsa: '),
        text('pastikan kemasan tertutup rapat, memiliki nomor izin edar resmi yang berlaku, serta petunjuk penyimpanan yang jelas.'),
      ]),
      heading('d5-h2', 2, 'Cara Penyimpanan Setelah Kemasan Dibuka'),
      paragraph('d5-p2', [
        text(
          'Simpan produk kering dalam wadah kedap udara, kering, dan sejuk, serta gunakan sendok bersih dan kering setiap kali mengambil porsi makan.',
        ),
      ]),
    ],
  }),

  createDummyArticle({
    id: 'dummy-6',
    title: 'Mengenal Jadwal dan Rutinitas Makan MPASI yang Konsisten',
    slug: 'mengenal-jadwal-dan-rutinitas-makan-mpasi',
    status: 'Published',
    date: '2026-11-05',
    updated: null,
    category: 'Panduan MPASI',
    categorySlug: 'panduan-mpasi',
    tags: ['Jadwal MPASI', 'MPASI 6 Bulan', 'Pola Makan'],
    excerpt:
      'Contoh pembagian waktu makan utama, camilan, dan menyusui agar anak mengenali rasa lapar dan kenyang secara alami.',
    coverUrl: null,
    coverPath: SITE_CONFIG.fallbackCoverPath,
    coverAlt: 'Ilustrasi placeholder jadwal dan rutinitas makan MPASI Dapur Gemas',
    featured: false,
    author: SITE_CONFIG.defaultAuthor,
    references: [],
    blocks: [
      paragraph('d6-p1', [
        text(
          'Jadwal makan yang teratur membantu sistem pencernaan bayi bekerja dengan pola yang lebih dapat diprediksi dan membantu anak mengenali sinyal lapar.',
        ),
      ]),
      heading('d6-h1', 2, 'Prinsip Dasar Mengatur Jarak Makan'),
      paragraph('d6-p2', [
        text(
          'Beri jeda sekitar 2 hingga 3 jam antara waktu menyusui atau camilan dengan jam makan utama agar anak datang ke meja makan dengan rasa lapar yang cukup.',
        ),
      ]),
      heading('d6-h2', 2, 'Contoh Struktur Harian Sederhana'),
      bullet('d6-b1', [text('Pagi: Sarapan MPASI sekitar pukul 08.00 setelah menyusu pagi.')]),
      bullet('d6-b2', [text('Siang: Makan siang sekitar pukul 12.00 setelah camilan pagi ringan.')]),
      bullet('d6-b3', [text('Sore: Makan malam sekitar pukul 17.30–18.00 sebelum rutinitas tidur.')]),
    ],
  }),

  createDummyArticle({
    id: 'dummy-7',
    title: 'Mengenal Lemak Tambahan dan Karbohidrat Seimbang pada MPASI',
    slug: 'mengenal-lemak-tambahan-dan-karbohidrat-mpasi',
    status: 'Published',
    date: '2026-11-01',
    updated: null,
    category: 'Nutrisi Bayi',
    categorySlug: 'nutrisi-bayi',
    tags: ['Lemak Tambahan', 'Nutrisi Bayi', 'Tekstur MPASI'],
    excerpt:
      'Memahami peran sumber energi seperti karbohidrat dan lemak tambahan dalam menyusun menu MPASI yang seimbang.',
    coverUrl: null,
    coverPath: SITE_CONFIG.fallbackCoverPath,
    coverAlt: 'Ilustrasi placeholder lemak tambahan dan karbohidrat MPASI Dapur Gemas',
    featured: false,
    author: SITE_CONFIG.defaultAuthor,
    references: [],
    blocks: [
      paragraph('d7-p1', [
        text(
          'Selain protein hewani, karbohidrat dan lemak sehat berperan sebagai sumber energi utama bagi bayi yang sedang aktif bergerak dan belajar hal baru.',
        ),
      ]),
      heading('d7-h1', 2, 'Pilihan Karbohidrat yang Mudah Diolah'),
      paragraph('d7-p2', [
        text(
          'Nasi, kentang, ubi, jagung, dan oat dapat diolah bergantian agar anak mengenal ragam rasa dan tekstur sejak dini.',
        ),
      ]),
      heading('d7-h2', 2, 'Sumber Lemak Tambahan'),
      paragraph('d7-p3', [
        text(
          'Minyak kelapa, minyak zaitun, mentega tawar, santan segar, atau alpukat dapat ditambahkan ke dalam menu rumahan untuk melengkapi energi harian sesuai porsi yang wajar.',
        ),
      ]),
    ],
  }),

  createDummyArticle({
    id: 'dummy-draft-8',
    title: 'Draft: Ide Bekal Perjalanan Anak Usia 12 Bulan (Tidak Tayang Publik)',
    slug: 'draft-ide-bekal-perjalanan-anak',
    status: 'Draft',
    date: '2026-11-28',
    updated: null,
    category: 'Tips Produk',
    categorySlug: 'tips-produk',
    tags: ['Tips Produk'],
    excerpt: 'Artikel contoh berstatus Draft untuk memastikan artikel Draft tidak tampil di publik.',
    coverUrl: null,
    coverPath: SITE_CONFIG.fallbackCoverPath,
    coverAlt: 'Draft artikel',
    featured: false,
    author: SITE_CONFIG.defaultAuthor,
    references: [],
    blocks: [
      paragraph('d8-p1', [text('Konten draft ini tidak boleh muncul di halaman publik.')]),
    ],
  }),
];
