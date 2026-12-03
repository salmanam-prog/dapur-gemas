# Catatan Gambar & Atribusi (Dapur Gemas)

Saat ini website menggunakan gambar placeholder vektor (SVG) bawaan yang dibuat khusus menggunakan palet warna resmi Dapur Gemas, tanpa mengambil foto dari pihak ketiga:

- `src/assets/hero-dapur-gemas.jpg` — Gambar visual utama Hero di halaman Beranda (milik Dapur Gemas, dioptimalkan otomatis menjadi WebP oleh Astro Image).
- `public/images/hero-editorial.svg` — Placeholder SVG awal sebelum diganti gambar Hero resmi.
- `public/images/placeholder-cover.svg` — Placeholder gambar untuk kartu artikel (mode dummy), fallback gambar Notion yang gagal diunduh, dan kartu produk sementara.

## Mengganti dengan Foto Asli Dapur & Produk Anda

Foto asli dapur dan produk **Abon Bayi** serta **Kremesan Bayi** Dapur Gemas jauh lebih dianjurkan agar website terasa autentik dan terpercaya oleh orang tua:

1. **Foto Hero Beranda**:
   - Simpan foto beresolusi baik (disarankan rasio 4:3 atau 16:9, format `.webp` atau `.jpg`) di `public/images/hero-editorial.jpg` (atau `.webp`), lalu ubah atribut `src="/images/hero-editorial.svg"` di `src/components/Hero.astro` dan `src/pages/index.astro`.
2. **Foto Produk (Abon Bayi & Kremesan Bayi)**:
   - Simpan foto masing-masing produk di `public/images/` lalu perbarui atribut `src` dan `alt` pada `src/pages/produk.astro` serta `src/components/ProductSoftSelling.astro`.
3. **Foto Artikel Blog**:
   - Diisi langsung lewat kolom **Cover** dan blok **Image** pada halaman artikel di Notion. Saat build dijalankan, sistem otomatis mengunduh dan menyimpannya ke `public/notion-images/`.
