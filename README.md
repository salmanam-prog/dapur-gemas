# Dapur Gemas — Media Edukasi MPASI & Parenting

Website resmi **Dapur Gemas** yang dirancang sebagai media edukasi seputar MPASI, nutrisi bayi usia 6–24 bulan, inspirasi resep harian, dan parenting dengan pendekatan *soft selling* (80% edukasi, 20% pengenalan produk abon bayi dan kremesan bayi).

Website ini dibangun sebagai **Static Site Generation (SSG)** yang cepat, ramah SEO, mudah dikelola dari Notion tanpa perlu menyentuh kode setelah online, dan otomatis berjalan dengan konten *dummy* jika Notion belum dihubungkan.

---

## 1. Teknologi yang Digunakan

- **Framework**: Astro (`^7.4.14`, Static Site Generation)
- **Bahasa**: TypeScript (`strict`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **CMS (Pengelola Artikel)**: Notion API (`@notionhq/client` v5+, memakai `dataSources.query`)
- **SEO & Feed**: `@astrojs/sitemap`, `@astrojs/rss`, JSON-LD (`Organization`, `WebSite`, `BlogPosting`, `BreadcrumbList`)
- **Font Lokal**: `@fontsource-variable/playfair-display` dan `@fontsource-variable/inter`
- **Hosting & Deployment**: GitHub + Vercel

---

## 2. Struktur Folder Proyek

```text
Dapur Gemas/
├── public/
│   ├── images/              # Gambar statis & placeholder (hero, cover, CREDITS.md)
│   ├── notion-images/       # Cache gambar unduhan dari Notion saat build (diabaikan Git)
│   ├── favicon.ico
│   └── favicon.svg
├── scripts/
│   └── sync-notion-images.ts # Skrip pra-build untuk mengunduh gambar artikel Notion
├── src/
│   ├── components/          # Komponen UI (Navbar, Footer, Hero, NotionBlocks, SearchBar, dll.)
│   ├── layouts/             # Layout utama (Layout.astro) & detail artikel (ArticleLayout.astro)
│   ├── lib/                 # Integrasi Notion, dummy data, kategori, SEO, image cache, config
│   ├── pages/               # Seluruh halaman publik, blog, kategori, pagination, RSS, robots, search
│   └── styles/
│       └── global.css       # Design system (CSS variables palet warna, tipografi, dark mode)
├── .env.example             # Contoh file variabel rahasia (salin menjadi .env)
├── .gitignore
├── astro.config.mjs         # Pengaturan Astro, site URL, sitemap, Tailwind v4, redirect /artikel
├── package.json
├── tsconfig.json
├── vercel.json              # Redirect 301 /artikel -> /blog di server Vercel
├── PROJECT_BRIEF.md
└── README.md
```

---

## 3. Persiapan Node.js

Proyek ini membutuhkan **Node.js versi 22.23.4 atau lebih baru** (teruji di Node.js `v24.19.0`).

1. Cek apakah Node.js sudah terpasang dengan membuka terminal / Command Prompt / PowerShell, lalu ketik:
   ```bash
   node -v
   npm -v
   ```
2. Jika belum ada, unduh dan pasang versi LTS terbaru dari situs resmi: https://nodejs.org/

---

## 4. Instalasi di Komputer Lokal

Buka terminal di dalam folder proyek `Dapur Gemas`, lalu jalankan:

```bash
npm install
```

*(Catatan khusus Windows PowerShell: jika muncul error `npm.ps1 cannot be loaded`, jalankan `npm.cmd install` atau gunakan Command Prompt.)*

---

## 5. Menjalankan Website di Localhost

Untuk melihat website di komputer Anda sendiri:

```bash
npm run dev
```

Lalu buka browser dan kunjungi alamat yang muncul (biasanya `http://localhost:4321`).

- Jika Notion belum dihubungkan, website **tetap berjalan normal** memakai 7 artikel contoh (*dummy*) dan menampilkan penanda kecil di bagian paling atas bahwa mode *dummy* sedang aktif.
- Untuk menghentikan server lokal, tekan `Ctrl + C` di terminal.

---

## 6. Panduan Menghubungkan Notion CMS

Agar Anda bisa menulis dan menerbitkan artikel langsung dari Notion:

### A. Membuat Notion Integration
1. Buka https://www.notion.so/profile/integrations dan login ke akun Notion Anda.
2. Klik tombol **New integration** (atau **+ Create new integration**).
3. Isi nama integration, misalnya: `Dapur Gemas Website`.
4. Pilih workspace Notion tempat database artikel Anda berada.
5. Pada tipe integration, pilih **Internal**.
6. Klik **Save**, lalu buka tab **Secrets** dan salin **Internal Integration Secret** (diawali dengan `ntn_...` atau `secret_...`).
   - **PENTING**: Jangan pernah membagikan token ini ke orang lain atau mengunggahnya ke GitHub.

### B. Membuat Database Artikel & Seluruh Propertinya
Buat halaman database baru (Full page database) di Notion, misalnya bernama `Artikel Dapur Gemas`, lalu buat **12 properti (kolom)** berikut dengan nama dan tipe yang persis sama:

| No | Nama Properti | Tipe di Notion | Keterangan / Pilihan |
| --- | --- | --- | --- |
| 1 | `Title` | **Title** | Judul artikel |
| 2 | `Slug` | **Text** (`rich_text`) | URL artikel (mis. `panduan-mpasi-6-bulan`). Boleh dikosongkan, sistem akan membuatkannya otomatis dari `Title`. |
| 3 | `Status` | **Select** | Pilihan wajib: `Draft` dan `Published`. Hanya `Published` yang tampil di website. |
| 4 | `Date` | **Date** | Tanggal publikasi artikel. |
| 5 | `Category` | **Select** | Buat **tepat 5 pilihan** berikut: `Panduan MPASI`, `Nutrisi Bayi`, `Resep MPASI`, `Parenting`, `Tips Produk`. |
| 6 | `Tags` | **Multi-select** | Kata kunci detail (mis. `Zat Besi`, `MPASI 6 Bulan`, `GTM`) untuk fitur Artikel Terkait. |
| 7 | `Excerpt` | **Text** (`rich_text`) | Ringkasan singkat artikel (maksimal ~160 karakter). |
| 8 | `Cover` | **Files & media** | Foto sampul artikel. |
| 9 | `Featured` | **Checkbox** | Centang jika ingin ditampilkan di bagian **Artikel Unggulan**. |
| 10 | `Author` | **Text** (`rich_text`) | Nama penulis (jika kosong, otomatis memakai `Tim Editorial Dapur Gemas`). |
| 11 | `Updated` | **Date** | Opsional — tanggal pembaruan artikel jika ada revisi. |
| 12 | `References` | **Text** (`rich_text`) | Opsional — sumber bacaan resmi, **satu referensi per baris** dengan format `Judul Sumber | https://alamat-url.com`. |

### C. Menghubungkan Integration ke Database Notion
1. Buka halaman database `Artikel Dapur Gemas` di Notion.
2. Klik menu titik tiga (`...`) di pojok kanan atas halaman.
3. Pilih **Connections** (atau **Connect to**).
4. Cari dan pilih integration `Dapur Gemas Website` yang baru Anda buat, lalu klik **Confirm**.

### D. Mendapatkan Database ID / Data Source ID
1. Buka database `Artikel Dapur Gemas` di browser atau Notion, lalu klik **Share → Copy link** (atau salin URL dari address bar browser).
2. Contoh URL database Notion:
   `https://www.notion.so/nama-workspace/1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d?v=999999...`
3. Bagian **32 karakter sebelum tanda tanya `?v=`** (yaitu `1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d`) adalah **Database ID** (`NOTION_DATABASE_ID`).
4. Pada Notion API terbaru (`@notionhq/client` v5+), setiap database memiliki *Data Source ID*:
   - **Cara termudah**: Anda cukup mengisi `NOTION_DATABASE_ID` saja di `.env` — sistem website Dapur Gemas akan otomatis mengambil `data_source_id` yang sesuai lewat API Notion.
   - Jika Anda sudah mengetahui `data_source_id` secara langsung (dari menu *Manage data sources → Copy data source ID* di Notion), Anda juga dapat mengisinya ke `NOTION_DATA_SOURCE_ID`.

### E. Mengisi Artikel di Notion
- Tulis isi artikel di dalam halaman (page) masing-masing baris database menggunakan blok standar Notion (Heading 2/3, Paragraf, Bullet/Numbered list, Callout, Quote, Image + Caption, To-do, Divider).
- Gunakan **Heading 2** dan **Heading 3** untuk subjudul agar **Daftar Isi (Table of Contents)** otomatis muncul dengan rapi.
- Isi `Tags` yang relevan agar artikel terkait (*Related Articles*) saling terhubung.
- Ubah `Status` menjadi **`Draft`** selama masih disusun, dan ubah ke **`Published`** jika sudah siap tayang.

### F. Mengisi File `.env`
1. Salin file `.env.example` menjadi file baru bernama `.env` di folder utama proyek.
2. Isi token dan ID Anda:
   ```env
   NOTION_TOKEN=ntn_token_rahasia_anda
   NOTION_DATABASE_ID=id_database_32_karakter_anda
   # Opsional jika ingin langsung mengisi Data Source ID:
   NOTION_DATA_SOURCE_ID=
   PUBLIC_SITE_URL=https://dapurgemas.vercel.app
   ```
3. Jalankan ulang `npm run dev` atau `npm run build` untuk melihat artikel asli dari Notion.

---

## 7. Build Production Lokal

Untuk menguji proses *build* lengkap (sinkronisasi gambar Notion + pembuatan seluruh halaman statis ke folder `dist/`):

```bash
npm run check
npm run build
```

Perintah `npm run build` otomatis menjalankan:
1. `npm run sync:images` (`tsx scripts/sync-notion-images.ts`) untuk mengunduh cover & gambar artikel Notion ke `public/notion-images/` (URL gambar Notion kedaluwarsa dalam ~1 jam, sehingga gambar disimpan lokal setiap kali build).
2. `astro build` untuk membangun seluruh halaman statis, sitemap, RSS feed, dan `search-index.json`.

Untuk melihat hasil build statis secara lokal:

```bash
npm run preview
```

---

## 8. Panduan Upload ke GitHub & Deploy ke Vercel

### A. Menghubungkan ke GitHub
1. Buat akun di https://github.com jika belum punya.
2. Buat repository baru (misalnya `dapur-gemas`, boleh **Private** atau **Public**).
3. Di folder proyek, jalankan perintah berikut di terminal (ganti URL dengan alamat repo Anda):
   ```bash
   git init
   git add .
   git commit -m "Inisialisasi website Dapur Gemas"
   git branch -M main
   git remote add origin https://github.com/USERNAME-ANDA/dapur-gemas.git
   git push -u origin main
   ```
4. Pastikan file `.env` **tidak ikut terkirim** (sudah otomatis dicegah oleh `.gitignore`).

### B. Deploy ke Vercel
1. Buka https://vercel.com dan login menggunakan akun GitHub Anda.
2. Klik **Add New... → Project**.
3. Pilih repository `dapur-gemas` lalu klik **Import**.
4. Pastikan pengaturan build (biasanya otomatis terdeteksi):
   - **Framework Preset**: `Astro`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Buka bagian **Environment Variables**, lalu tambahkan variabel berikut:
   - `NOTION_TOKEN` → isi dengan token rahasia integration Notion Anda.
   - `NOTION_DATABASE_ID` → isi dengan Database ID Notion Anda (atau `NOTION_DATA_SOURCE_ID`).
   - `PUBLIC_SITE_URL` → isi `https://dapurgemas.vercel.app` (atau domain kustom Anda nanti).
6. Klik **Deploy** dan tunggu hingga proses selesai. Website Anda akan aktif di alamat seperti `https://dapurgemas.vercel.app`.

---

## 9. Otomatisasi Update dari Notion ke Vercel (Deploy Hook + Automation)

Karena website ini bersifat **Static Site Generation (SSG)**, setiap kali Anda menerbitkan atau mengedit artikel di Notion, website perlu di-*build* ulang agar perubahan muncul di publik.

> **Penting dipahami**: **Vercel Deploy Hook hanya memicu build ulang ketika URL-nya dipanggil** — Deploy Hook **tidak bisa mendeteksi perubahan di Notion secara otomatis sendirian**. Anda memerlukan layanan otomasi pihak ketiga (seperti **Make.com**, **n8n**, atau **Zapier**) sebagai jembatan antara Notion dan Vercel.

### Alur Kerja Otomatisasi (8 Langkah)
1. Pemilik menulis atau memperbarui artikel di database Notion.
2. Pemilik mengubah `Status` artikel menjadi **`Published`**.
3. Layanan automation (Make / n8n) memeriksa atau menerima pemicu perubahan dari database Notion.
4. Automation memanggil URL **Vercel Deploy Hook** (metode `POST`).
5. Vercel menjalankan ulang `npm run build` di server production.
6. Integrasi Notion API mengambil daftar artikel `Published` terbaru.
7. Skrip pra-build menyinkronkan gambar cover dan gambar isi artikel terbaru ke folder `public/notion-images/`.
8. Website Dapur Gemas otomatis diperbarui dan online dalam beberapa menit.

### Cara Membuat Vercel Deploy Hook
1. Buka proyek Anda di dashboard Vercel → **Settings → Git → Deploy Hooks**.
2. Isi nama hook (misalnya `Notion Publish Update`) dan pilih branch `main`.
3. Klik **Create Hook**, lalu **salin URL webhook** yang muncul (jangan dibagikan ke publik).

### Cara Menghubungkan via Make.com atau n8n
1. Buat skenario baru di **Make.com** (paket gratis tersedia) atau **n8n**:
   - **Trigger (Modul 1)**: Pilih **Notion → Watch Database Items** (hubungkan ke akun Notion dan pilih database `Artikel Dapur Gemas`, pantau perubahan item / `Updated time`).
   - **Filter (Opsional)**: Hanya lanjut jika properti `Status` bernilai `Published`.
   - **Action (Modul 2)**: Pilih **HTTP → Make a Request**:
     - **URL**: Tempel URL **Vercel Deploy Hook** Anda.
     - **Method**: `POST`
2. Aktifkan skenario / workflow tersebut.

*(Saat ini otomatisasi belum aktif sampai Anda membuat Deploy Hook di Vercel dan menghubungkannya di Make/n8n.)*

---

## 10. Daftar Placeholder yang Harus Anda Lengkapi

Sebelum promosi penuh, silakan ganti seluruh placeholder berikut dengan data resmi Dapur Gemas:

1. **Kontak & Media Sosial** di [`src/lib/site-config.ts`](src/lib/site-config.ts):
   - `contact.email` (contoh: `'halo@dapurgemas.id'`)
   - `contact.whatsappNumber` (contoh: `'6281234567890'`)
   - `contact.instagramUrl` & `contact.instagramHandle`
   *(Selama masih kosong, tombol kontak/sosial otomatis disembunyikan agar tidak ada tombol mati.)*
2. **Informasi Produk Resmi** di [`src/pages/produk.astro`](src/pages/produk.astro):
   - Daftar varian resmi Abon Bayi dan Kremesan Bayi
   - Komposisi bahan resmi
   - Berat bersih & jenis kemasan
   - Saran usia & petunjuk penyimpanan
   - Nomor izin edar (P-IRT / BPOM) dan sertifikasi Halal resmi (jika ada)
   - Harga resmi & saluran pemesanan
3. **Profil Usaha** di [`src/pages/tentang-kami.astro`](src/pages/tentang-kami.astro):
   - Cerita singkat berdirinya Dapur Gemas, tahun berdiri, kota dapur, dan tim pengelola.
4. **Halaman Legal** di [`src/pages/kebijakan-privasi.astro`](src/pages/kebijakan-privasi.astro) dan [`src/pages/disclaimer.astro`](src/pages/disclaimer.astro):
   - Tanggal berlaku resmi, nama pemilik/badan usaha, dan email resmi pengelola.
5. **Foto Asli Dapur & Produk** di `public/images/` (lihat panduan di [`public/images/CREDITS.md`](public/images/CREDITS.md)):
   - Ganti `hero-editorial.svg` (foto utama beranda) dan `placeholder-cover.svg` (foto produk) dengan foto asli dapur dan kemasan Dapur Gemas.
6. **Referensi Artikel** di Notion:
   - Pastikan setiap artikel nutrisi/kesehatan menyertakan rujukan tepercaya (seperti IDAI, Kementerian Kesehatan RI, atau WHO) pada properti `References`.

---

## 11. Troubleshooting Error Umum

| Masalah | Kemungkinan Penyebab | Solusi |
| --- | --- | --- |
| Website masih menampilkan artikel *dummy* padahal `.env` sudah diisi | Server belum di-restart, atau `NOTION_TOKEN` / ID masih kosong, atau integration belum diundang ke database | Pastikan `.env` tersimpan di folder utama proyek, undang integration lewat menu `... → Connections` di Notion, lalu jalankan ulang `npm run dev`. |
| Error `object_not_found` dari Notion API | Database ID salah atau integration belum diberi akses ke database tersebut | Periksa ulang ID 32 karakter dari URL database dan pastikan integration sudah terhubung di menu **Connections** database. |
| Artikel sudah ditulis di Notion tetapi tidak muncul di website | Properti `Status` masih `Draft` atau kosong | Ubah kolom `Status` di Notion menjadi tepat **`Published`**, lalu jalankan ulang build (atau tunggu Vercel Deploy Hook selesai). |
| Gambar artikel tidak muncul atau tampil gambar placeholder | Format file gambar di Notion tidak didukung atau URL gagal diakses saat build | Periksa koneksi internet saat build dan pastikan gambar di Notion berupa file gambar standar (`.jpg`, `.png`, `.webp`). Cek log terminal `[image-cache]` untuk detailnya. |
| Error `npm.ps1 cannot be loaded` di Windows PowerShell | Kebijakan eksekusi skrip PowerShell di Windows dibatasi | Gunakan `npm.cmd` (misalnya `npm.cmd run dev`) atau jalankan perintah lewat Command Prompt (`cmd`). |
| Perubahan di Vercel belum terlihat setelah edit Notion | Website statis perlu build ulang di Vercel | Picu build ulang manual di tab **Deployments** Vercel atau siapkan **Deploy Hook + Make/n8n** sesuai panduan di Bagian 9. |
