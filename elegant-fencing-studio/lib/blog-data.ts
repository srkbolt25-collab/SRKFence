import type { Metadata } from 'next';
import sanitizeHtml from 'sanitize-html';
import {
  buildBreadcrumbSchema, buildSeoMetadata, buildWebPageSchema,
  companyName, getBlogKeywordSet, siteUrl,
} from '@/lib/seo';
import { legacyBlogPosts, legacyBlogMetadata } from './blog-legacy';

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  image: string;
  category: string;
  readTime: string;
  date?: string;
  dateModified?: string;
  content: string;
  keywords: string;
  metaTitle: string;
  metaDescription: string;
}

// MongoDB records are normalized without changing the saved records or URLs.
type BlogRecord = Record<string, unknown>;
const fallbackImage = '/blog/hero-fence.jpg';
const str = (value: unknown) => typeof value === 'string' ? value.trim() : '';

function dateString(value: unknown): string | undefined {
  if (typeof value !== 'string' && !(value instanceof Date)) return;
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) return;
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? (date.toISOString().slice(0, 10) === value ? value : undefined)
    : date.toISOString();
}

function validSlug(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && value === value.trim()
    && value !== '.' && value !== '..' && !/[\/\\?#%\x00-\x1f\x7f]/.test(value);
}

export function blogPath(slug: string): string {
  return '/blog/' + encodeURIComponent(slug);
}

export function blogUrl(slug: string): string {
  return siteUrl + blogPath(slug);
}

function normalizeImage(value: unknown): string | undefined {
  const image = str(value);
  if (!image || /[\\\x00-\x1f\x7f]/.test(image)) return;
  if (image.startsWith('/') && !image.startsWith('//')) return image;
  try {
    const url = new URL(image);
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      if (url.username || url.password) return;
      if (url.origin === siteUrl || url.origin === 'https://srkfencing.com') {
        return url.pathname + url.search;
      }
      return url.href;
    }
  } catch { /* Invalid image: use the existing fallback. */ }
}

export function isUnoptimizedBlogImage(image: string): boolean {
  if (image.startsWith('/')) return false;
  try {
    const url = new URL(image);
    return url.protocol !== 'https:' || url.hostname !== 'res.cloudinary.com';
  } catch { return true; }
}

function absoluteImage(image: string): string {
  return new URL(image, siteUrl).href;
}

export function formatBlogDate(date?: string): string {
  return date ? new Date(date).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  }) : '';
}

// SSR makes stored HTML active at initial load. Preserve article formatting and links,
// but remove executable markup, handlers, unsafe schemes and arbitrary embeds.
export function sanitizeBlogContent(content: string): string {
  return sanitizeHtml(content, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'figure', 'figcaption', 'mark', 's', 'u', 'sub', 'sup', 'hr', 'details', 'summary'],
    allowedAttributes: {
      '*': ['class', 'id', 'title', 'lang', 'dir'],
      a: ['href', 'name', 'target', 'rel', 'title'],
      img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
      td: ['colspan', 'rowspan', 'headers'],
      th: ['colspan', 'rowspan', 'scope', 'headers'],
      ol: ['start', 'type'],
      li: ['value'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowedSchemesByTag: { img: ['http', 'https'] },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => ({
        tagName, attribs: attribs.target === '_blank'
          ? { ...attribs, rel: Array.from(new Set((attribs.rel || '').split(/\s+/).filter(Boolean).concat(['noopener', 'noreferrer']))).join(' ') }
          : attribs,
      }),
    },
  });
}

function plainText(html: string): string {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ').replace(/\s+/g, ' ').trim();
}

function legacyPost(slug: string): BlogPost | undefined {
  const post = Object.prototype.hasOwnProperty.call(legacyBlogPosts, slug) ? legacyBlogPosts[slug] : undefined;
  if (!post) return;
  const meta = legacyBlogMetadata[slug];
  return {
    ...post, slug,
    keywords: meta?.keywords || post.keywords || '',
    metaTitle: meta?.metaTitle || post.title,
    metaDescription: meta?.metaDescription || post.description,
    dateModified: post.date,
  };
}

function normalizePost(row: BlogRecord, slug: string, fallback?: BlogPost): BlogPost | undefined {
  const title = str(row.title) || fallback?.title;
  const rawContent = str(row.content);
  const content = rawContent ? sanitizeBlogContent(rawContent) : fallback?.content;
  if (!title || !content) return;
  const text = plainText(content);
  if (!text) return;
  const description = str(row.description) || str(row.metaDescription)
    || fallback?.description || text.slice(0, 160);
  const date = dateString(row.date) || fallback?.date;
  const modified = dateString(row.updatedAt);
  const dateModified = modified && (!date || Date.parse(modified) >= Date.parse(date))
    ? modified : fallback?.dateModified || date;
  return {
    slug, title, content, description,
    image: normalizeImage(row.image) || fallback?.image || fallbackImage,
    category: str(row.category) || fallback?.category || 'Fencing Guide',
    readTime: str(row.readTime) || fallback?.readTime || Math.max(1, Math.ceil(text.split(/\s+/).length / 220)) + ' min read',
    date, dateModified,
    keywords: str(row.keywords) || fallback?.keywords || '',
    metaTitle: str(row.metaTitle) || title,
    metaDescription: str(row.metaDescription) || description,
  };
}

/**
 * Rows are ordered by MongoDB createdAt descending. Database-published versions
 * override legacy copies, with one canonical URL per slug. A draft-only DB
 * override suppresses a legacy copy. No draft contents enter the public dataset.
 */
export function mergePublishedBlogPosts(rows: BlogRecord[], automatedRows: BlogRecord[] = []): BlogPost[] {
  const published = new Map<string, BlogPost>();
  const draftSlugs = new Set<string>();
  for (const row of rows) {
    if (!validSlug(row.slug)) continue;
    if (row.status === 'Draft') draftSlugs.add(row.slug);
    if (row.status !== 'Published' || published.has(row.slug)) continue;
    const post = normalizePost(row, row.slug, legacyPost(row.slug));
    if (post) published.set(row.slug, post);
  }
  for (const slug of Object.keys(legacyBlogPosts)) {
    if (!published.has(slug) && !draftSlugs.has(slug)) {
      const post = legacyPost(slug);
      if (post) published.set(slug, post);
    }
  }
  // Repository-managed automation may add new articles, but must not replace
  // historical articles or bypass an existing database draft/disabled slug.
  const reserved = new Set(rows.filter(row => validSlug(row.slug)).map(row => row.slug));
  for (const row of automatedRows) {
    if (!validSlug(row.slug) || row.status !== 'Published' || reserved.has(row.slug)
      || published.has(row.slug) || draftSlugs.has(row.slug)
      || Object.prototype.hasOwnProperty.call(legacyBlogPosts, row.slug)) continue;
    const post = normalizePost(row, row.slug);
    if (post) published.set(row.slug, post);
  }
  return [...published.values()].sort((a, b) =>
    (b.date ? Date.parse(b.date) : 0) - (a.date ? Date.parse(a.date) : 0));
}

export function buildArticleMetadata(post: BlogPost): Metadata {
  const keywords = getBlogKeywordSet(post.slug, post.keywords.split(',').map(k => k.trim()));
  const base = buildSeoMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: blogPath(post.slug),
    keywords,
    image: absoluteImage(post.image),
    intent: 'Fencing project guide and buyer education.',
  });
  return {
    ...base,
    alternates: { canonical: blogUrl(post.slug) },
    openGraph: {
      type: 'article',
      url: blogUrl(post.slug),
      title: typeof base.title === 'string' ? base.title : post.metaTitle,
      description: post.metaDescription,
      siteName: companyName,
      images: [{ url: absoluteImage(post.image), alt: post.title }],
      ...(post.date ? { publishedTime: post.date } : {}),
      ...(post.dateModified ? { modifiedTime: post.dateModified } : {}),
      section: post.category,
    },
  };
}

const publisher = {
  '@type': 'Organization',
  name: companyName,
  url: siteUrl,
  logo: { '@type': 'ImageObject', url: siteUrl + '/new_whitelogog.png' },
};

export function buildBlogPosting(post: BlogPost): Record<string, unknown> {
  const url = blogUrl(post.slug);
  const keywords = getBlogKeywordSet(post.slug, post.keywords.split(',').map(k => k.trim()));
  return {
    '@type': 'BlogPosting',
    '@id': url + '#article',
    headline: post.title,
    description: post.description,
    articleSection: post.category,
    inLanguage: 'en',
    url,
    author: { '@type': 'Organization', name: companyName, url: siteUrl },
    publisher,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: absoluteImage(post.image),
    ...(post.date ? { datePublished: post.date } : {}),
    ...(post.dateModified ? { dateModified: post.dateModified } : {}),
    ...(keywords.length ? { keywords: keywords.join(', ') } : {}),
  };
}

export function buildArticleSchemas(post: BlogPost): Array<Record<string, unknown>> {
  const path = blogPath(post.slug);
  return [
    { '@context': 'https://schema.org', ...buildBlogPosting(post) },
    buildWebPageSchema(post.title, post.description, path),
    buildBreadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog' },
      { label: post.title, href: path },
    ]),
  ];
}
