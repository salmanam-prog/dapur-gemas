import { existsSync } from 'node:fs';
import path from 'node:path';
import { getAllPublishedArticles, getDataSourceMode } from '../src/lib/notion';

async function main(): Promise<void> {
  const envPath = path.join(process.cwd(), '.env');
  if (existsSync(envPath) && typeof process.loadEnvFile === 'function') {
    try {
      process.loadEnvFile(envPath);
    } catch {
      // Abaikan jika .env tidak dapat dibaca; environment sistem tetap dipakai
    }
  }

  console.log('[sync-notion-images] Memulai sinkronisasi gambar artikel...');
  const mode = getDataSourceMode();

  if (mode === 'dummy') {
    console.log(
      '[sync-notion-images] Mode dummy aktif (NOTION_TOKEN / ID belum diisi). Tidak ada gambar Notion yang perlu diunduh.',
    );
    return;
  }

  const articles = await getAllPublishedArticles();
  console.log(
    `[sync-notion-images] Selesai menyinkronkan ${articles.length} artikel berstatus Published.`,
  );
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  console.warn(`[sync-notion-images] Peringatan sinkronisasi: ${message}`);
  // Jangan gagalkan build jika sinkronisasi bermasalah; fallback tetap menjaga website berjalan
});
