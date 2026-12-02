import { SITE_CONFIG } from './site-config';
import type { NotionBlockNode, RichTextSegment } from './types';

function richTextToPlain(segments: RichTextSegment[]): string {
  return segments.map((segment) => segment.plainText).join('');
}

/**
 * Mengekstrak seluruh teks polos dari pohon blok Notion secara rekursif.
 */
export function extractPlainTextFromBlocks(blocks: NotionBlockNode[]): string {
  const parts: string[] = [];

  for (const block of blocks) {
    if (block.type === 'divider') {
      continue;
    }

    if (block.type === 'image') {
      const captionText = richTextToPlain(block.caption).trim();
      if (captionText) parts.push(captionText);
      continue;
    }

    if (block.type === 'code') {
      const captionText = richTextToPlain(block.caption).trim();
      if (captionText) parts.push(captionText);
      continue;
    }

    const text = richTextToPlain(block.richText).trim();
    if (text) parts.push(text);

    if ('children' in block && block.children.length > 0) {
      const childText = extractPlainTextFromBlocks(block.children);
      if (childText) parts.push(childText);
    }
  }

  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Menghitung jumlah kata dan estimasi waktu baca (~200 kata/menit untuk bahasa Indonesia).
 */
export function calculateReadingTime(
  blocks: NotionBlockNode[],
  wordsPerMinute: number = SITE_CONFIG.blog.wordsPerMinute,
): { wordCount: number; readingTimeMinutes: number; plainText: string } {
  const plainText = extractPlainTextFromBlocks(blocks);
  const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / Math.max(1, wordsPerMinute)));

  return {
    wordCount,
    readingTimeMinutes,
    plainText,
  };
}
