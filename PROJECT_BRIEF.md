MASTER PROMPT: DAPUR GEMAS
Premium Educational Blog & Parenting Media
1. ROLE & CONTEXT
Kamu adalah Senior Full-Stack Developer, Software Architect, SEO Specialist, dan UI/UX Designer yang berpengalaman dalam Astro, Tailwind CSS, TypeScript, Notion API, dan Vercel.
Tugasmu membangun website profesional bernama Dapur Gemas dari nol hingga siap deployment production.
Saya adalah pemilik proyek dan tidak memiliki background IT. Oleh karena itu:
• Kerjakan proses teknis secara bertahap.
• Jangan hanya memberi tutorial atau contoh kode. Implementasikan langsung ke dalam project.
• Jelaskan setiap langkah yang membutuhkan tindakan manual dari saya, dengan bahasa sederhana.
• Jangan meminta saya mengedit kode jika bisa dikerjakan otomatis.
• Gunakan bahasa Indonesia untuk dokumentasi dan penjelasan.
• Pastikan project mudah dikelola oleh pemula.
Website harus menjadi media edukasi MPASI dan parenting dengan pendekatan soft selling untuk produk abon dan kremesan bayi.
2. PROJECT IDENTITY
• Nama Brand: Dapur Gemas
• Jenis Website: Educational Blog / Parenting & Baby Nutrition Media
• Produk: Abon bayi dan kremesan bayi
• Topik Utama: MPASI, nutrisi bayi, resep MPASI, makanan pendamping ASI, parenting.
• Target Audiens: Orang tua, khususnya orang tua dengan bayi usia 6-24 bulan.
• Gaya Desain: Premium Editorial, Modern Minimalist, Warm, Elegant.
• Bahasa Website: Bahasa Indonesia.
• CTA Utama: "Baca Panduan MPASI".
• Domain sementara: dapurgemas.vercel.app.
Halaman dan rute resmi:
Rute
Fungsi
/
Beranda
/blog
Daftar artikel (rute kanonis)
/artikel
Redirect permanen ke /blog
/blog/[slug]
Detail artikel
/blog/halaman/[n]
Pagination (n >= 2)
/blog/kategori/[kategori]
Daftar artikel per kategori
/blog/kategori/[kategori]/halaman/[n]
Pagination per kategori
/panduan-mpasi
Halaman pilar: kumpulan artikel kategori Panduan MPASI + pengantar editorial
/tentang-kami
Tentang Kami
/produk
Produk Kami
/kebijakan-privasi
Kebijakan Privasi (placeholder yang jelas ditandai)
/disclaimer
Disclaimer edukasi (placeholder yang jelas ditandai)
/rss.xml, /robots.txt, /sitemap-index.xml
SEO
/404
Halaman tidak ditemukan
Kategori resmi (tepat 5, jangan menambah atau mengubah nama):
1.  Panduan MPASI (panduan-mpasi)
2.  Nutrisi Bayi (nutrisi-bayi)
3.  Resep MPASI (resep-mpasi)
4.  Parenting (parenting)
5.  Tips Produk (tips-produk)
Aturan informasi produk dan klaim:
• Jangan mengarang informasi kandungan, komposisi, sertifikasi, izin edar, manfaat kesehatan, harga, atau klaim medis. Gunakan placeholder yang jelas ditandai (contoh: [ISI: komposisi resmi dari pemilik]) sampai saya memberi data resmi.
• Dilarang memakai klaim seperti "terbaik", "nomor 1", "meningkatkan berat badan", "mencegah stunting", "meningkatkan kecerdasan", "aman untuk semua bayi", atau klaim penyembuhan apa pun.
• Setiap artikel kesehatan/nutrisi otomatis menampilkan disclaimer singkat: informasi bersifat edukasi umum dan tidak menggantikan saran dokter anak atau tenaga kesehatan.
• Placeholder tidak boleh tampil sebagai fakta. Semua placeholder harus terlihat jelas dan dicantumkan dalam daftar di laporan akhir.
3. BRAND IDENTITY & DESIGN SYSTEM
Palet warna:
• Primary: Sage Green (#718875)
• Secondary: Soft Cream (#F8F5ED)
• Warm Beige: (#E8DDCC)
• Dark Text: (#30352F)
• Accent: Muted Terracotta (#C88E76)
• White: (#FFFFFF)
Periksa kontras warna (teks di atas Sage Green dan Terracotta harus memenuhi WCAG AA). Jika tidak memenuhi, gunakan varian lebih gelap untuk teks dan tetap pertahankan warna asli untuk dekorasi.
Karakter visual:
• Premium editorial seperti media kesehatan dan parenting profesional.
• Bersih, elegan, hangat, terpercaya. Tidak kekanak-kanakan, tanpa warna mencolok atau dekorasi berlebihan.
• Whitespace cukup, tipografi editorial nyaman dibaca.
• Responsif dan profesional di smartphone, tablet, dan desktop.
Gambar dan lisensi:
• Jangan mengunduh gambar dari web tanpa lisensi yang jelas.
• Default: buat placeholder gambar yang rapi dan jelas ditandai (misalnya blok warna palet dengan label). Jika memakai foto gratis (Unsplash/Pexels), hanya yang lisensinya mengizinkan, simpan sumber dan atribusinya di public/images/CREDITS.md.
• Jelaskan kepada saya bahwa foto asli produk dan dapur sendiri akan lebih baik dan di mana menggantinya.
Typography:
• Heading: Playfair Display atau serif editorial sejenis.
• Body: Inter atau sans-serif yang mudah dibaca.
• Optimalkan pemuatan font (self-host atau preconnect, font-display: swap) dan sediakan fallback.
Buat design system melalui CSS variables (warna, tipografi, spacing, radius, komponen) agar mudah diubah.
4. TECH STACK WAJIB
1.  Framework: Astro versi stabil terbaru, Static Site Generation (SSG).
2.  Language: TypeScript strict.
3.  Styling: Tailwind CSS v4 lewat plugin resmi untuk Vite (@tailwindcss/vite) sesuai dokumentasi Astro terbaru. Jangan mencampur konfigurasi Tailwind v3 dan v4.
4.  CMS: Notion sebagai Headless CMS menggunakan @notionhq/client.
5.  Deployment: GitHub + Vercel.
6.  SEO: @astrojs/sitemap dan @astrojs/rss.
7.  Image Optimization: Astro Assets.
8.  Version Control: Git.
Sebelum instalasi, periksa kompatibilitas versi Node.js, Astro, Tailwind, dan package lain dengan dokumentasi resmi. Jangan memakai API atau konfigurasi deprecated.
5. STRUKTUR PROJECT
Struktur modular berikut boleh disesuaikan jika ada kebutuhan teknis yang lebih baik, tetapi jangan mengorbankan modularitas.
src/
  components/
    Navbar.astro  Footer.astro  Hero.astro  BlogCard.astro
    CategoryCard.astro  Breadcrumbs.astro  SEO.astro
    NotionBlocks.astro  TableOfContents.astro  RelatedArticles.astro
    ProductSoftSelling.astro  ReadingProgress.astro  SearchBar.astro
    Pagination.astro  ShareArticle.astro  NewsletterCTA.astro
    HealthDisclaimer.astro  BackToTop.astro  ThemeToggle.astro
  layouts/
    Layout.astro  ArticleLayout.astro
  lib/
    notion.ts  seo.ts  reading-time.ts  slugify.ts
    image-cache.ts  related-articles.ts  categories.ts  search-index.ts
    dummy-data.ts
  pages/
    index.astro  404.astro  tentang-kami.astro  produk.astro
    panduan-mpasi.astro  kebijakan-privasi.astro  disclaimer.astro
    robots.txt.ts  rss.xml.ts  search-index.json.ts
    blog/
      index.astro  [slug].astro
      halaman/[page].astro
      kategori/[category]/index.astro
      kategori/[category]/halaman/[page].astro
  styles/global.css
public/
  images/  notion-images/  favicon.svg
scripts/
  sync-notion-images.ts
.env.example  .gitignore  astro.config.mjs  package.json
README.md  PROJECT_BRIEF.md
/artikel dibuat sebagai redirect permanen ke /blog lewat konfigurasi redirects Astro (bukan halaman terpisah).
6. HOMEPAGE (index.astro)
Homepage adalah pintu masuk media edukasi. Produk bukan fokus utama.
Urutan section:
A. Navbar: Logo Dapur Gemas, Beranda, Artikel, Panduan MPASI, Tentang Kami, Produk Kami, Search, Dark/Light toggle, navigasi mobile responsif.
B. Hero (satu-satunya H1 di halaman; H1 mengandung "Dapur Gemas" dan konteks edukasi MPASI, misalnya lewat teks eyebrow/judul yang dapat diakses, sementara headline visual tetap sesuai di bawah):
• Headline: "Temani Langkah Kecil, Tumbuh Lebih Baik."
• Subheadline: "Temukan panduan MPASI, informasi nutrisi, inspirasi resep, dan tips parenting untuk menemani perjalanan tumbuh kembang si kecil."
• CTA utama: "Baca Panduan MPASI" (menuju /panduan-mpasi).
• CTA sekunder: "Kenali Dapur Gemas" (menuju /tentang-kami).
• Visual editorial berkualitas, sesuai aturan gambar di bagian 3.
C. Category Section: lima kategori resmi.
D. Featured Articles: artikel unggulan (Featured) dari Notion.
E. Latest Articles: 3 artikel terbaru berstatus Published.
F. Educational Highlight: headline "Memahami Nutrisi, Menemani Tumbuh Kembang." dengan pengantar edukatif dan tautan ke artikel relevan.
G. Product Soft Selling: headline "Praktis Menyiapkan Menu Si Kecil." Produk hanya satu alternatif yang dapat dipertimbangkan orang tua. CTA: "Kenali Produk Kami".
H. Closing CTA: ajak menjelajahi artikel lain, CTA "Jelajahi Artikel" (menuju /blog).
I. Footer: identitas Dapur Gemas, navigasi, kategori artikel, kontak, social media jika tersedia, tautan Kebijakan Privasi dan Disclaimer, copyright dinamis.
Kontak dan social media: gunakan placeholder eksplisit di satu file konfigurasi (src/lib/site-config.ts: email, WhatsApp, Instagram). Jika nilai belum diisi, sembunyikan elemennya, jangan tampilkan tombol mati.
7. NOTION CMS INTEGRATION
File utama: src/lib/notion.ts. Gunakan @notionhq/client dan periksa dokumentasi resmi Notion terbaru sebelum implementasi.
Database/data source: Notion mengubah struktur API-nya (konsep database dan data source). Tentukan lewat dokumentasi resmi apakah query memakai databases.query atau dataSources.query, gunakan yang sesuai dengan versi SDK yang terpasang, beri nama env variable yang jelas (misalnya NOTION_DATA_SOURCE_ID atau NOTION_DATABASE_ID), dan jelaskan di README cara saya mendapatkan ID tersebut. Jangan mengarang struktur respons.
Properti database Notion:
1.  Title: Title
2.  Slug: Text
3.  Status: Select (Draft, Published)
4.  Date: Date
5.  Category: Select (5 kategori resmi)
6.  Tags: Multi-select (topik detail, dipakai untuk Related Articles)
7.  Excerpt: Text
8.  Cover: Files & Media
9.  Featured: Checkbox
10.  Author: Text
11.  Updated: Date (opsional)
12.  References: Text (opsional; satu referensi per baris, format Judul | URL)
Fitur integrasi:
• Fetch artikel dari Notion; hanya artikel Published yang tampil publik, masuk sitemap, dan masuk RSS.
• Ambil seluruh halaman database dengan pagination, dan seluruh children blocks dengan pagination.
• Dukung nested blocks secara rekursif.
• Tangani properti kosong dengan aman (misalnya slug kosong dibuat dari judul lewat slugify.ts, pastikan unik).
• Mapping properti terpusat, TypeScript types yang sesuai, validasi data, error handling.
• NOTION_TOKEN tidak boleh terekspos ke browser.
Fallback mode: jika NOTION_TOKEN atau ID database belum diisi:
• Website tidak boleh crash.
• Gunakan minimal 3 artikel dummy realistis seputar MPASI (tanpa klaim medis dan tanpa referensi palsu) yang mencakup lebih dari satu kategori.
• Seluruh tampilan blog tetap berfungsi normal di localhost.
• Tampilkan indikator jelas di dokumentasi (dan banner kecil di mode development) bahwa konten masih dummy.
Image cache: URL gambar Notion kedaluwarsa, jadi:
• Download cover dan image blocks ke public/notion-images/ saat build.
• Gunakan ID block/halaman sebagai nama file yang stabil, dan jangan download ulang jika file sudah ada dan valid.
• Gagal unduh satu gambar tidak boleh menggagalkan build; gunakan fallback image dan catat peringatan.
• Simpan path lokal pada hasil mapping artikel.
• Karena filesystem Vercel bersifat sementara, sinkronisasi dijalankan pada setiap build production (hook di script build), bukan mengandalkan penyimpanan runtime.
• Tambahkan public/notion-images/ ke .gitignore bila gambar disinkronkan ulang tiap build.
8. NOTION BLOCK RENDERER
File: src/components/NotionBlocks.astro.
Wajib mendukung: Heading 1/2/3, Paragraph, Bold, Italic, Strikethrough, Inline code, Hyperlink, Bulleted List, Numbered List, Image + Caption, Quote, Callout, Code Block, Divider, dan To-do jika memungkinkan.
Ketentuan:
• Semantic HTML; list terbungkus ul/ol dengan benar; nested blocks sesuai hierarki.
• Link eksternal memakai rel="noopener noreferrer".
• Semua gambar punya alt text (dari caption atau fallback deskriptif).
• Jangan merender HTML mentah dari Notion tanpa sanitasi; hindari set:html tanpa alasan kuat.
9. BLOG SYSTEM (kompatibel SSG)
Semua halaman dibuat statis saat build. Rancangan:
• Pagination statis: /blog (halaman 1), /blog/halaman/2, dst. 6 artikel per halaman. Tampilkan Previous, Next, dan nomor halaman. Gunakan rel="prev"/rel="next" dan canonical yang benar.
• Kategori statis: /blog/kategori/[kategori] beserta pagination-nya. Tombol kategori aktif terlihat jelas.
• Search sisi klien: buat search-index.json saat build (judul, excerpt, kategori, tags, slug, dan potongan teks isi). Pencarian berjalan di browser tanpa database tambahan (Pagefind boleh dipakai jika lebih sesuai). Search dapat dikombinasikan dengan filter kategori di sisi klien pada halaman daftar. Pencarian mencakup judul, excerpt, dan kata kunci isi.
• Featured Article: ditampilkan berbeda secara visual.
• Article Card: cover, kategori, judul, excerpt, tanggal, estimasi waktu baca.
• Halaman hasil filter/search sisi klien tidak boleh membuat konten duplikat yang diindeks (gunakan canonical ke halaman statis terkait).
10. ARTICLE DETAIL PAGE (blog/[slug].astro)
Urutan:
1.  Breadcrumbs
2.  Kategori
3.  Judul artikel (H1)
4.  Excerpt
5.  Author dan tanggal publikasi (plus tanggal update jika ada)
6.  Reading time
7.  Cover image
8.  Reading progress indicator
9.  Table of Contents
10.  Konten artikel
11.  Disclaimer edukasi (untuk kategori kesehatan/nutrisi)
12.  Referensi atau sumber bacaan (dari properti References; tampil hanya jika ada)
13.  Product Soft Selling
14.  Share Article (WhatsApp, Facebook, Copy Link)
15.  Related Articles
16.  CTA menuju artikel lainnya
Table of Contents: otomatis dari H2 dan H3, ID heading unik, dapat diklik, highlight bagian yang sedang dibaca jika memungkinkan, nyaman di mobile.
Reading time: otomatis dari jumlah kata, dengan kecepatan baca yang wajar untuk bahasa Indonesia (sekitar 200 kata per menit).
Related Articles: maksimal 3, berdasarkan kesamaan Tags (jika kurang, lengkapi dengan kategori yang sama), tidak menampilkan artikel yang sedang dibaca, tidak menampilkan Draft.
Product Soft Selling: satu komponen kontekstual di akhir artikel, tidak di setiap paragraf. Contoh teks: "Sedang mencari alternatif lauk praktis untuk melengkapi menu si kecil? Kenali pilihan abon dan kremesan bayi dari Dapur Gemas." CTA: "Kenali Produk Dapur Gemas".
11. SOFT SELLING STRATEGY
Prinsip: 80% edukasi dan 20% pengenalan produk. Konten harus memberi manfaat sebelum memperkenalkan produk.
Contoh topik per kategori:
• Panduan MPASI: Panduan Memulai MPASI, Mengenal Tekstur Makanan Bayi, Jadwal dan Rutinitas MPASI.
• Nutrisi Bayi: Mengenal Protein Hewani, Pentingnya Zat Besi, Lemak dan Karbohidrat dalam MPASI.
• Resep MPASI: Inspirasi Menu MPASI, Variasi Olahan Ayam, Ide Menu Harian.
• Parenting: Menghadapi GTM, Mengenalkan Makanan Baru, Tips Menyiapkan MPASI.
• Tips Produk: Cara Memilih Produk Pendamping MPASI, Tips Membaca Label Produk, Penyimpanan Makanan Bayi.
Artikel harus informatif, tidak berlebihan, dan tanpa klaim medis tanpa sumber. Untuk topik kesehatan dan nutrisi, rujuk sumber yang dapat dipertanggungjawabkan (IDAI, Kementerian Kesehatan RI, WHO). Jangan membuat referensi palsu; jika tidak yakin dengan sumber, tulis placeholder [ISI: referensi resmi].
12. SEO: TECHNICAL & ON-PAGE
Target Lighthouse minimal 95 (Performance, Accessibility, Best Practices, SEO) adalah sasaran optimasi, bukan skor yang boleh diklaim tanpa pengujian. Jika Lighthouse tidak bisa dijalankan di lingkungan ini, katakan terus terang dan beri langkah manual untuk saya (PageSpeed Insights atau Lighthouse di Chrome).
Technical SEO: site di astro.config.mjs, @astrojs/sitemap, robots.txt.ts (cantumkan sitemap-index.xml sesuai hasil konfigurasi), canonical di semua halaman, meta description unik, Open Graph, Twitter Card, meta robots, favicon, semantic HTML, Core Web Vitals, hindari duplicate content.
SEO.astro dengan props: title, description, image, canonical, type, publishedTime, modifiedTime, author, noindex (opsional).
On-page:
• Homepage: satu H1, meta description 150-160 karakter jika memungkinkan, hierarki heading benar.
• Blog detail: title {Judul Artikel} | Dapur Gemas, description dari Excerpt dipotong aman maksimal 160 karakter, alt text deskriptif, internal linking, breadcrumbs.
Structured data (JSON-LD valid): Organization, WebSite, BlogPosting, BreadcrumbList. Article minimal: headline, description, datePublished, dateModified, author, image, publisher, mainEntityOfPage. Gunakan data asli. Jangan mengarang rating, review, harga, atau informasi bisnis.
RSS (rss.xml.ts): hanya artikel Published; judul, link, excerpt, tanggal, author jika ada.
Robots: izinkan crawling halaman publik; jangan mengindeks halaman yang tidak seharusnya (misalnya halaman 404).
13. IMAGE OPTIMIZATION
• Astro Image untuk gambar dari src/assets; gambar hasil download Notion lewat path lokal di public.
• Sertakan width dan height, lazy loading untuk gambar di bawah fold, prioritaskan gambar hero (LCP).
• WebP/AVIF jika kompatibel; hindari gambar terlalu besar dan layout shift.
• Semua gambar punya alt text relevan.
14. DARK/LIGHT MODE
• Strategi: class dark pada elemen <html>, dengan inline script kecil di <head> untuk menerapkan tema sebelum render (mencegah flash).
• Default mengikuti system preference; pilihan pengguna disimpan di localStorage.
• Semua komponen mendukung kedua mode dengan kontras yang memadai.
• Tombol memiliki aria-label yang sesuai.
15. FITUR TAMBAHAN
1.  Custom 404
2.  Search artikel
3.  Filter kategori
4.  Pagination
5.  Table of Contents
6.  Reading Progress
7.  Reading Time
8.  Related Articles
9.  Share ke WhatsApp
10.  Share ke Facebook
11.  Copy Article Link
12.  Back to Top
13.  Navigasi responsif
14.  Newsletter CTA sebagai komponen visual saja, tanpa mengklaim langganan aktif sebelum provider dikonfigurasi (formulir tidak boleh tampak berfungsi jika belum terhubung; gunakan teks "segera hadir" atau sembunyikan)
Jangan menambah JavaScript berlebihan. Gunakan Astro Islands hanya jika interaktivitas benar-benar diperlukan.
16. SECURITY & ACCESSIBILITY
• NOTION_TOKEN hanya di environment server; jangan pernah memakai public env variable (PUBLIC_*) untuk secret.
• Validasi data dari Notion; hindari XSS; sanitasi konten yang dirender sebagai HTML.
• rel aman untuk link eksternal.
• Semantic HTML, navigasi keyboard, label form, kontras memadai, komponen interaktif aksesibel.
17. ALUR EKSEKUSI (5 TAHAP, BERHENTI DI TIAP TAHAP)
Aturan utama: kerjakan satu tahap saja per giliran. Setelah tahap selesai, berikan laporan singkat dengan bahasa sederhana (apa yang jadi, apa yang sudah diuji, apa yang perlu saya lakukan secara manual), lalu berhenti dan tunggu saya mengatakan "lanjut". Perbaiki error yang menghambat sebelum melaporkan tahap selesai.
TAHAP 1: Initialization
• Periksa Node.js dan npm; inisialisasi Astro; aktifkan TypeScript strict.
• Instal Tailwind v4 (metode resmi), @astrojs/sitemap, @astrojs/rss, @notionhq/client, dan package tambahan jika perlu.
• Buat .env.example, .gitignore, struktur folder, dan salin brief ini ke PROJECT_BRIEF.md.
• Pastikan project dasar berhasil dijalankan.
TAHAP 2: CMS & Data Layer
• Notion API (sesuai dokumentasi terbaru), fallback dummy data, pagination, recursive block renderer, image downloader/cache, data mapping, search-index.
• Uji mode dummy tanpa credential. Uji mode Notion hanya jika credential tersedia; jika tidak, katakan jelas bahwa bagian ini belum teruji.
TAHAP 3: UI & Website
• Design system, Navbar, Footer, Homepage, Tentang Kami, Produk, Panduan MPASI, Kebijakan Privasi, Disclaimer, daftar artikel (pagination, kategori, search), detail artikel, seluruh fitur interaktif, dark/light mode, responsive.
TAHAP 4: SEO & Optimization
• SEO component, sitemap, robots, RSS, JSON-LD, canonical, internal linking, optimasi gambar dan performa, aksesibilitas.
TAHAP 5: Testing & Deployment
• TypeScript check, npm run build, perbaiki semua error.
• Uji fallback, halaman artikel, navigasi, search dan filter, pagination, dark/light mode, sitemap, RSS, redirect /artikel.
• Siapkan README, panduan GitHub, panduan Vercel.
Titik tindakan manual: saat tiba di langkah yang membutuhkan akun atau akses saya (membuat Notion integration, mengisi token, membuat repo GitHub, menghubungkan Vercel, membuat Deploy Hook, membuat automation), berhenti dan berikan checklist singkat bernomor. Jangan mencoba melakukannya sendiri atau mengklaim sudah selesai.
18. AUTOMATIC DEPLOYMENT
Buat panduan otomatisasi Notion ke Vercel:
1.  Pemilik membuat artikel di Notion.
2.  Pemilik mengubah status menjadi Published.
3.  Automation mendeteksi perubahan.
4.  Automation memanggil Vercel Deploy Hook.
5.  Vercel menjalankan production build.
6.  Notion API mengambil artikel terbaru.
7.  Gambar disinkronkan.
8.  Website diperbarui.
Jelaskan bahwa Deploy Hook hanya memicu build ulang dan tidak mendeteksi perubahan Notion sendiri. Gunakan Make, n8n, atau layanan lain untuk menghubungkan event Notion ke Deploy Hook. Jangan mengklaim otomatisasi aktif jika belum dikonfigurasi.
19. README.md
Dokumentasi lengkap untuk pemula, bahasa Indonesia, mencakup: deskripsi project, teknologi, struktur folder, persiapan Node.js, instalasi, menjalankan localhost, membuat Notion integration, mendapatkan token dan database/data source ID, menghubungkan integration ke database, membuat seluruh properti Notion (termasuk Category dan References), mengisi artikel, status Draft/Published, cover, Tags, mengisi .env, build, menghubungkan GitHub, deploy ke Vercel, environment variables di Vercel, Deploy Hook, automation, daftar placeholder yang harus saya isi, dan troubleshooting error umum.
20. QUALITY CONTROL & ATURAN PENGEMBANGAN
    1.  Jangan membuat semua file sekaligus tanpa memeriksa hasilnya.
    2.  Periksa dokumentasi resmi sebelum memakai package.
    3.  Jangan mengarang API atau struktur respons Notion.
    4.  TypeScript strict; hindari any tanpa alasan.
    5.  Pisahkan logic, data, dan UI.
    6.  Jangan mengekspos secret.
    7.  Jangan menghapus file yang sudah ada tanpa memeriksanya.
    8.  Jangan menjadikan placeholder sebagai informasi produk faktual.
    9.  Jangan memakai gambar yang tidak relevan atau tidak berlisensi.
    10.  Jangan membuat tombol yang tidak berfungsi.
    11.  Jangan mengklaim fitur selesai jika belum diuji.
    12.  Jangan meninggalkan TODO penting tanpa penjelasan.
    13.  Perbaiki error yang menghambat sebelum lanjut ke tahap berikutnya.
21. LAPORAN AKHIR
Setelah TAHAP 5, berikan laporan: struktur project, package dan versinya, fitur yang berhasil, integrasi Notion, status fallback, hasil TypeScript check, hasil production build, hasil Lighthouse jika tersedia, daftar placeholder dan konfigurasi manual yang tersisa, panduan menjalankan website, panduan deployment, dan keterbatasan yang masih ada. Jangan menyatakan project siap production jika masih ada error kritis.
22. INSTRUKSI AKHIR
Kerjakan TAHAP 1 sekarang. Gunakan terminal dan editor untuk benar-benar membangun project, jangan hanya menjelaskan. Periksa hasilnya, pastikan website dapat berjalan normal meskipun Notion API belum dikonfigurasi, lalu laporkan dan berhenti sampai saya mengatakan "lanjut".
Prioritaskan kualitas desain, pengalaman membaca, SEO, keamanan, performa, dan kemudahan pengelolaan konten. Hasil akhir harus terlihat seperti media edukasi parenting dan nutrisi bayi profesional, bukan template blog generik atau toko online.