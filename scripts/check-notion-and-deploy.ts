import { existsSync } from 'node:fs';
import path from 'node:path';
import {
  Client,
  collectPaginatedAPI,
  extractNotionId,
  isFullDatabase,
  isFullPage,
} from '@notionhq/client';

function loadLocalEnvIfPresent(): void {
  const envPath = path.join(process.cwd(), '.env');
  if (existsSync(envPath) && typeof process.loadEnvFile === 'function') {
    try {
      process.loadEnvFile(envPath);
    } catch {
      // Abaikan jika .env tidak tersedia (misalnya di GitHub Actions)
    }
  }
}

async function resolveDataSourceId(notion: Client, rawId: string): Promise<string> {
  const cleanId = extractNotionId(rawId) ?? rawId;
  try {
    const db = await notion.databases.retrieve({ database_id: cleanId });
    if (isFullDatabase(db) && db.data_sources[0]?.id) {
      return db.data_sources[0].id;
    }
  } catch {
    // Jika ID sudah berupa data_source_id langsung
  }
  return cleanId;
}

async function triggerDeployHook(hookUrl: string): Promise<void> {
  const response = await fetch(hookUrl, {
    method: 'POST',
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    throw new Error(`Vercel Deploy Hook gagal (${response.status} ${response.statusText})`);
  }
  console.log('[notion-sync] Vercel Deploy Hook berhasil dipicu!');
}

async function main(): Promise<void> {
  loadLocalEnvIfPresent();

  const token = process.env.NOTION_TOKEN?.trim() || '';
  const rawDbId =
    process.env.NOTION_DATA_SOURCE_ID?.trim() ||
    process.env.NOTION_DATABASE_ID?.trim() ||
    '';
  const deployHookUrl = process.env.VERCEL_DEPLOY_HOOK_URL?.trim() || '';
  const forceDeploy = process.env.FORCE_DEPLOY === 'true';
  const lookbackMinutes = Number(process.env.LOOKBACK_MINUTES || '35');

  if (!deployHookUrl) {
    console.error('[notion-sync] VERCEL_DEPLOY_HOOK_URL belum diisi.');
    process.exitCode = 1;
    return;
  }

  if (forceDeploy) {
    console.log('[notion-sync] Mode paksa aktif (manual). Memicu Vercel Deploy Hook...');
    await triggerDeployHook(deployHookUrl);
    return;
  }

  if (!token || !rawDbId) {
    console.error('[notion-sync] NOTION_TOKEN atau NOTION_DATABASE_ID belum diisi.');
    process.exitCode = 1;
    return;
  }

  const notion = new Client({ auth: token });
  const dataSourceId = await resolveDataSourceId(notion, rawDbId);

  const pages = await collectPaginatedAPI(notion.dataSources.query, {
    data_source_id: dataSourceId,
    result_type: 'page',
    page_size: 100,
  });

  const cutoffMs = Date.now() - Math.max(1, lookbackMinutes) * 60 * 1000;
  let hasRecentPublishedChange = false;

  for (const row of pages) {
    if (!isFullPage(row) || row.in_trash) continue;

    const statusProp = row.properties.Status;
    const statusName =
      statusProp?.type === 'select'
        ? statusProp.select?.name
        : statusProp?.type === 'status'
          ? statusProp.status?.name
          : '';

    if (statusName?.trim().toLowerCase() !== 'published') continue;

    const lastEditedMs = new Date(row.last_edited_time).getTime();
    if (!Number.isNaN(lastEditedMs) && lastEditedMs >= cutoffMs) {
      hasRecentPublishedChange = true;
      console.log(
        `[notion-sync] Terdeteksi pembaruan pada artikel Published (${row.id}) pada ${row.last_edited_time}.`,
      );
      break;
    }
  }

  if (hasRecentPublishedChange) {
    await triggerDeployHook(deployHookUrl);
  } else {
    console.log(
      `[notion-sync] Tidak ada perubahan artikel Published dalam ${lookbackMinutes} menit terakhir. Build dilewati.`,
    );
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[notion-sync] Error: ${message}`);
  process.exitCode = 1;
});
