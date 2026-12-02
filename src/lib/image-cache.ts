import { access, mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { SITE_CONFIG } from './site-config';

const CACHE_DIR = path.join(process.cwd(), 'public', 'notion-images');
const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.svg']);

function sanitizeCacheId(rawId: string): string {
  return rawId.replace(/[^a-zA-Z0-9_-]/g, '-').replace(/-+/g, '-');
}

function extensionFromContentType(contentType: string | null): string | null {
  if (!contentType) return null;
  const normalized = contentType.split(';')[0]?.trim().toLowerCase();
  switch (normalized) {
    case 'image/jpeg':
    case 'image/jpg':
      return '.jpg';
    case 'image/png':
      return '.png';
    case 'image/webp':
      return '.webp';
    case 'image/avif':
      return '.avif';
    case 'image/gif':
      return '.gif';
    case 'image/svg+xml':
      return '.svg';
    default:
      return null;
  }
}

function extensionFromUrl(imageUrl: string): string | null {
  try {
    const parsed = new URL(imageUrl);
    const ext = path.extname(parsed.pathname).toLowerCase();
    return ALLOWED_EXTENSIONS.has(ext) ? ext : null;
  } catch {
    return null;
  }
}

async function ensureCacheDir(): Promise<void> {
  await mkdir(CACHE_DIR, { recursive: true });
}

async function findExistingCachedFile(safeId: string): Promise<string | null> {
  try {
    const entries = await readdir(CACHE_DIR);
    const prefix = `${safeId}.`;
    const match = entries.find((file) => file.startsWith(prefix));
    if (!match) return null;

    const fullPath = path.join(CACHE_DIR, match);
    await access(fullPath);
    const info = await stat(fullPath);
    if (info.isFile() && info.size > 0) {
      return `/notion-images/${match}`;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Mengunduh dan menyimpan gambar dari URL Notion ke public/notion-images/
 * dengan nama file stabil berbasis ID.
 * Jika gagal mengunduh, mengembalikan path gambar fallback tanpa menggagalkan build.
 */
export async function cacheNotionImage(
  imageUrl: string | null | undefined,
  stableId: string,
): Promise<string> {
  if (!imageUrl || !imageUrl.trim()) {
    return SITE_CONFIG.fallbackCoverPath;
  }

  const trimmedUrl = imageUrl.trim();

  // Jika sudah berupa path lokal (mis. dari data dummy atau aset statis), kembalikan langsung
  if (trimmedUrl.startsWith('/')) {
    return trimmedUrl;
  }

  // Tolak protokol selain http/https demi keamanan
  if (!trimmedUrl.startsWith('https://') && !trimmedUrl.startsWith('http://')) {
    console.warn(`[image-cache] URL gambar tidak didukung untuk ${stableId}, memakai fallback.`);
    return SITE_CONFIG.fallbackCoverPath;
  }

  const safeId = sanitizeCacheId(stableId);

  try {
    await ensureCacheDir();

    const existingLocalPath = await findExistingCachedFile(safeId);
    if (existingLocalPath) {
      return existingLocalPath;
    }

    const response = await fetch(trimmedUrl, {
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      console.warn(
        `[image-cache] Gagal mengunduh gambar (${response.status}) untuk ${safeId}. Memakai fallback.`,
      );
      return SITE_CONFIG.fallbackCoverPath;
    }

    const contentType = response.headers.get('content-type');
    if (contentType && !contentType.toLowerCase().startsWith('image/')) {
      console.warn(
        `[image-cache] Tipe konten bukan gambar (${contentType}) untuk ${safeId}. Memakai fallback.`,
      );
      return SITE_CONFIG.fallbackCoverPath;
    }

    const arrayBuffer = await response.arrayBuffer();
    if (arrayBuffer.byteLength === 0) {
      console.warn(`[image-cache] File gambar kosong untuk ${safeId}. Memakai fallback.`);
      return SITE_CONFIG.fallbackCoverPath;
    }

    const ext = extensionFromContentType(contentType) ?? extensionFromUrl(trimmedUrl) ?? '.jpg';
    const fileName = `${safeId}${ext}`;
    const targetPath = path.join(CACHE_DIR, fileName);

    await writeFile(targetPath, Buffer.from(arrayBuffer));
    return `/notion-images/${fileName}`;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`[image-cache] Gagal menyimpan gambar ${safeId}: ${message}. Memakai fallback.`);
    return SITE_CONFIG.fallbackCoverPath;
  }
}
