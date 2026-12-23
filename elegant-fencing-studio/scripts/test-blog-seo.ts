// Run with node --import tsx scripts/test-blog-seo.ts. Uses synthetic records, not production data.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import {
  mergePublishedBlogPosts, blogPath, blogUrl, buildArticleMetadata,
  buildArticleSchemas, buildBlogPosting, sanitizeBlogContent, isUnoptimizedBlogImage,
} from '../lib/blog-data';
import { legacyBlogPosts, legacyBlogMetadata } from '../lib/blog-legacy';

const old = mergePublishedBlogPosts([]);
assert.equal(old.length, 16);
assert.equal(new Set(old.map(p => p.slug)).size, 16);
for (const p of old) {
  assert.equal(p.content, legacyBlogPosts[p.slug].content, 'Historical article content unchanged');
  assert.equal(p.metaTitle, legacyBlogMetadata[p.slug].metaTitle);
  assert.ok(existsSync('public' + p.image), p.image);
  assert.equal(buildArticleMetadata(p).alternates?.canonical, blogUrl(p.slug));
  assert.equal(buildBlogPosting(p).datePublished, p.date);
}

const fixtures = Array.from({ length: 32 }, (_, index) => ({
  slug: 'fixture-new-guide-' + index,
  title: 'New fencing guide ' + index,
  description: 'Useful project description.',
  content: '<h2>New article</h2><p>Specifying a fence? <a href="/products/welded-mesh-fence">Welded mesh</a> is an option.</p>',
  readTime: '4 min read',
  category: 'Project Guide',
  date: '2026-12-20',
  updatedAt: new Date('2026-12-21T09:00:00Z'),
  metaTitle: 'New article SEO title ' + index,
  metaDescription: 'Custom meta description.',
  image: 'https://res.cloudinary.com/demo/image/upload/sample.webp',
  keywords: 'fencing Saudi Arabia, welded mesh',
  status: 'Published',
}));

const mixed = mergePublishedBlogPosts([
  ...fixtures,
  { ...fixtures[0], title: 'Duplicate' },
  { ...fixtures[0], slug: 'draft-only', status: 'Draft' },
  { ...fixtures[0], slug: 'invalid/path' },
  { ...fixtures[0], slug: 'empty', content: '<script>bad()</script>' },
]);
assert.equal(mixed.length, 48);
assert.equal(new Set(mixed.map(p => p.slug)).size, 48);
assert.ok(!mixed.some(p => ['draft-only', 'invalid/path', 'empty'].includes(p.slug)));
assert.equal(mixed.find(p => p.slug === fixtures[0].slug)?.title, fixtures[0].title);
assert.ok(mixed[0].slug.startsWith('fixture-'));
for (const p of mixed) {
  const url = blogUrl(p.slug);
  const meta = buildArticleMetadata(p);
  const schema = buildArticleSchemas(p);
  assert.equal(meta.alternates?.canonical, url);
  assert.equal(meta.openGraph?.url, url);
  assert.equal(meta.openGraph && 'type' in meta.openGraph ? meta.openGraph.type : undefined, 'article');
  assert.equal(schema[0]['@type'], 'BlogPosting');
  assert.equal(schema[0].headline, p.title);
  assert.equal(schema[0].url, url);
  assert.equal(schema[1].url, url);
  assert.equal(schema[2]['@type'], 'BreadcrumbList');
  assert.equal((schema[2].itemListElement as Record<string, unknown>[]).at(-1)?.item, url);
  assert.ok(String(schema[0].image).startsWith('https://'));
}
const first = mixed.find(p => p.slug === fixtures[0].slug)!;
assert.equal(first.metaTitle, fixtures[0].metaTitle);
assert.equal(first.metaDescription, fixtures[0].metaDescription);
assert.equal(first.image, fixtures[0].image);
assert.equal(first.date, fixtures[0].date);
assert.equal(first.dateModified, fixtures[0].updatedAt.toISOString());
assert.equal(isUnoptimizedBlogImage(first.image), false);
assert.equal(isUnoptimizedBlogImage('https://example.org/image.jpg'), true);
assert.ok(first.content.includes('href="/products/welded-mesh-fence"'));
const override = mergePublishedBlogPosts([{ ...fixtures[0], slug: old[0].slug }]);
assert.equal(override.length, 16);
assert.equal(override.find(p => p.slug === old[0].slug)?.title, fixtures[0].title);
assert.equal(mergePublishedBlogPosts([{ slug: old[0].slug, status: 'Draft' }]).length, 15);
assert.equal(blogPath('fencing guide'), '/blog/fencing%20guide');
const sanitized = sanitizeBlogContent('<h2>Heading</h2><p><a href="/products">Safe</a><a href="javascript:alert(1)">Unsafe</a><img src="/blog/hero-fence.jpg" onerror="alert(2)"><script>alert(3)</script><iframe src="https://x.test">bad</iframe></p>');
assert.ok(sanitized.includes('<h2>Heading</h2>') && sanitized.includes('href="/products"'));
assert.ok(!/javascript:|onerror|<script|<iframe|alert\(/i.test(sanitized));
const undatedPost = mergePublishedBlogPosts([{ ...fixtures[0], date: 'invalid', updatedAt: null }]).find(p => p.slug === fixtures[0].slug)!;
assert.equal(undatedPost.date, undefined);
assert.equal(buildBlogPosting(undatedPost).datePublished, undefined);
console.log('PASS: 16 historical + 32 synthetic published posts; deduplication, draft exclusion, metadata, schemas, timestamps, images, and sanitized content.');

// Repository-managed automation uses the same rendering pipeline; database
// records (including drafts) and historical slugs always take precedence.
const automated = { ...fixtures[0], slug: 'automated-guide-test', image: '/blog/automated/automated-guide-test.webp' };
const repoMerged = mergePublishedBlogPosts(fixtures, [automated, automated, { ...automated, slug: old[0].slug }, { ...automated, slug: 'not-published', status: 'Draft' }]);
assert.equal(repoMerged.length, 49);
assert.equal(repoMerged.find(p => p.slug === automated.slug)?.content, automated.content);
assert.equal(buildArticleMetadata(repoMerged.find(p => p.slug === automated.slug)!).alternates?.canonical, blogUrl(automated.slug));
assert.equal(mergePublishedBlogPosts([{ ...automated, status: 'Draft' }], [automated]).some(p => p.slug === automated.slug), false);
assert.equal(mergePublishedBlogPosts([{ ...automated, title: 'Database override' }], [automated]).find(p => p.slug === automated.slug)?.title, 'Database override');
assert.equal(mergePublishedBlogPosts([], [{ ...automated, slug: old[0].slug }]).find(p => p.slug === old[0].slug)?.title, old[0].title);
console.log('PASS: repository-published blog entries, canonical metadata, deduplication and database/draft precedence.');
