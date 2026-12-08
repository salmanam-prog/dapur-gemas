export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export type CategorySlug =
  | 'panduan-mpasi'
  | 'nutrisi-bayi'
  | 'resep-mpasi'
  | 'parenting'
  | 'tips-produk';

export type CategoryName =
  | 'Panduan MPASI'
  | 'Nutrisi Bayi'
  | 'Resep MPASI'
  | 'Parenting'
  | 'Tips Produk';

export interface CategoryInfo {
  name: CategoryName;
  slug: CategorySlug;
  description: string;
  isHealthRelated: boolean;
}

export type ArticleStatus = 'Draft' | 'Published';

export interface ArticleReference {
  title: string;
  url: string | null;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RichTextSegment {
  plainText: string;
  href: string | null;
  annotations: {
    bold: boolean;
    italic: boolean;
    strikethrough: boolean;
    underline: boolean;
    code: boolean;
    color: string;
  };
}

export type NotionBlockNode =
  | {
      id: string;
      type: 'paragraph';
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    }
  | {
      id: string;
      type: 'heading_1';
      headingId: string;
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    }
  | {
      id: string;
      type: 'heading_2';
      headingId: string;
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    }
  | {
      id: string;
      type: 'heading_3';
      headingId: string;
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    }
  | {
      id: string;
      type: 'bulleted_list_item';
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    }
  | {
      id: string;
      type: 'numbered_list_item';
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    }
  | {
      id: string;
      type: 'to_do';
      checked: boolean;
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    }
  | {
      id: string;
      type: 'quote';
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    }
  | {
      id: string;
      type: 'callout';
      icon: string | null;
      color: string;
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    }
  | {
      id: string;
      type: 'code';
      language: string;
      richText: RichTextSegment[];
      caption: RichTextSegment[];
    }
  | {
      id: string;
      type: 'image';
      url: string;
      localPath: string;
      alt: string;
      caption: RichTextSegment[];
    }
  | {
      id: string;
      type: 'divider';
    }
  | {
      id: string;
      type: 'toggle';
      richText: RichTextSegment[];
      children: NotionBlockNode[];
    };

export interface Article {
  id: string;
  title: string;
  slug: string;
  status: ArticleStatus;
  date: string;
  updated: string | null;
  category: CategoryName;
  categorySlug: CategorySlug;
  tags: string[];
  excerpt: string;
  coverUrl: string | null;
  coverPath: string;
  coverAlt: string;
  featured: boolean;
  author: string;
  references: ArticleReference[];
  blocks: NotionBlockNode[];
  toc: TocHeading[];
  readingTimeMinutes: number;
  wordCount: number;
  plainTextExcerpt: string;
  isDummy: boolean;
}

export interface PaginatedResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}

export interface SearchIndexItem {
  id: string;
  title: string;
  slug: string;
  category: CategoryName;
  categorySlug: CategorySlug;
  tags: string[];
  excerpt: string;
  date: string;
  readingTimeMinutes: number;
  coverPath: string;
  coverAlt: string;
  featured: boolean;
  contentSnippet: string;
}
