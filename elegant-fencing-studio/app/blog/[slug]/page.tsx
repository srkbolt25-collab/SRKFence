import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteLayout from '@/components/SiteLayout';
import StructuredData from '@/components/StructuredData';
import BlogShareButton from '@/components/BlogShareButton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import Image from 'next/image';
import { getBlogKeywordSet } from '@/lib/seo';
import { getPublishedBlogPosts } from '@/lib/blog';
import { blogPath, blogUrl, buildArticleMetadata, buildArticleSchemas, formatBlogDate, isUnoptimizedBlogImage } from '@/lib/blog-data';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

type BlogPageProps = { params: { slug: string } };

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPublishedBlogPosts()).find((item) => item.slug === slug);
  if (!post) notFound();
  return buildArticleMetadata(post);
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blogPosts = await getPublishedBlogPosts();
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const buyerSearchTerms = getBlogKeywordSet(slug, post.keywords ? post.keywords.split(',').map((keyword: string) => keyword.trim()) : []);

  const currentIndex = blogPosts.findIndex((item) => item.slug === slug);
  const newerPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const olderPost = currentIndex >= 0 && currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const currentKeywords = new Set(
    (post.keywords ? post.keywords.split(',') : [])
      .map((keyword: string) => keyword.toLowerCase().trim())
      .filter(Boolean)
  );

  const recentPosts = blogPosts
    .filter((item) => item.slug !== slug)
    .slice(0, 6);

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== slug)
    .map((item) => {
      const itemKeywords = (item.keywords ? item.keywords.split(',') : [])
        .map((keyword: string) => keyword.toLowerCase().trim())
        .filter(Boolean);
      const keywordScore = itemKeywords.filter((keyword: string) => currentKeywords.has(keyword)).length;
      const categoryScore = item.category === post.category ? 2 : 0;
      const titleScore = item.title.toLowerCase().includes(slug.split('-')[0] || '') ? 1 : 0;
      return { ...item, score: keywordScore + categoryScore + titleScore };
    })
    .sort((a, b) => b.score - a.score || (b.date ? Date.parse(b.date) : 0) - (a.date ? Date.parse(a.date) : 0))
    .slice(0, 3);

  return (
    <>
    <StructuredData data={buildArticleSchemas(post)} />
    <SiteLayout>
      <section className="bg-background py-10 sm:py-14">
        <div className="container mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_330px] lg:px-8">
          <main className="min-w-0">
            <Link
              href="/blog"
              className="mb-6 inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>

            <article className="overflow-hidden rounded-sm border border-border bg-white shadow-sm">
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  {post.category}
                </div>
                <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  {post.title}
                </h1>
                <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                  {post.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
                  {post.date && <span className="inline-flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {formatBlogDate(post.date)}
                  </span>}
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              <div className="border-y border-border bg-white px-4 py-4 sm:px-6 lg:px-8">
                <div className="relative aspect-[1200/628] w-full overflow-hidden rounded-sm bg-white">
                  <Image
                    src={post.image}
                    unoptimized={isUnoptimizedBlogImage(post.image)}
                    alt={post.title}
                    fill
                    className="object-contain object-center bg-white"
                    sizes="(max-width: 1024px) 100vw, 820px"
                    priority
                  />
                </div>
              </div>

              <div
                className="p-6 sm:p-8 lg:p-10
                           [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-primary [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:leading-tight
                           [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-foreground [&_h3]:mt-7 [&_h3]:mb-3 [&_h3]:leading-snug
                           [&_p]:text-base [&_p]:text-muted-foreground [&_p]:mb-5 [&_p]:leading-8
                           [&_ul]:my-5 [&_ul]:pl-7 [&_ul]:list-disc [&_ul]:text-muted-foreground
                           [&_ol]:my-5 [&_ol]:pl-7 [&_ol]:list-decimal [&_ol]:text-muted-foreground
                           [&_li]:mb-2 [&_li]:leading-7
                           [&_strong]:text-foreground [&_strong]:font-semibold
                           [&_table]:w-full [&_table]:my-6 [&_table]:border-collapse
                           [&_table_th]:p-3 [&_table_th]:border [&_table_th]:border-border [&_table_th]:bg-muted [&_table_th]:text-foreground [&_table_th]:font-semibold [&_table_th]:text-left
                           [&_table_td]:p-3 [&_table_td]:border [&_table_td]:border-border [&_table_td]:text-muted-foreground
                           [&_a]:text-primary [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </article>

            {relatedPosts.length > 0 && (
              <section className="mt-10 rounded-sm border border-border bg-white p-6 shadow-sm sm:p-7">
                <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-extrabold text-foreground">Related fencing guides</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Continue reading with relevant SRK Fence blog articles.</p>
                  </div>
                  <Link href="/blog" className="inline-flex items-center text-sm font-bold text-primary hover:underline">
                    View all posts <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  {relatedPosts.map((item) => (
                    <article key={item.slug} className="group overflow-hidden rounded-sm border border-border bg-background transition hover:border-primary/40 hover:shadow-sm">
                      <Link href={blogPath(item.slug)} className="block">
                        <div className="relative aspect-[1200/628] w-full overflow-hidden bg-white">
                          <Image
                            src={item.image}
                            unoptimized={isUnoptimizedBlogImage(item.image)}
                            alt={item.title}
                            fill
                            className="object-contain object-center bg-white transition-transform duration-500 group-hover:scale-[1.01]"
                            sizes="(max-width: 768px) 100vw, 260px"
                          />
                        </div>
                      </Link>
                      <div className="p-4">
                        <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">{item.category}</div>
                        <Link href={blogPath(item.slug)}>
                          <h3 className="line-clamp-2 text-sm font-extrabold leading-6 text-foreground transition-colors group-hover:text-primary">{item.title}</h3>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-8 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
              {newerPost ? (
                <Link href={blogPath(newerPost.slug)} className="rounded-sm border border-border bg-white p-5 shadow-sm transition hover:border-primary/40 hover:shadow-hover">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Newer guide</span>
                  <h3 className="mt-2 text-base font-extrabold leading-6 text-foreground hover:text-primary">{newerPost.title}</h3>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
              {olderPost ? (
                <Link href={blogPath(olderPost.slug)} className="rounded-sm border border-border bg-white p-5 shadow-sm transition hover:border-primary/40 hover:shadow-hover sm:text-right">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Older guide</span>
                  <h3 className="mt-2 text-base font-extrabold leading-6 text-foreground hover:text-primary">{olderPost.title}</h3>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/blog"
                className="inline-flex items-center font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                View All Articles
              </Link>
              <BlogShareButton title={post.title} description={post.description} url={blogUrl(slug)} />
            </div>
          </main>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
              <h3 className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Search</h3>
              <div className="mt-5 flex rounded-sm border border-border bg-background px-3 py-2">
                <input className="w-full bg-transparent text-sm outline-none" placeholder="Search articles..." />
                <Search className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
              <h3 className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Popular Topics</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {buyerSearchTerms.slice(0, 8).map((keyword) => (
                  <span key={keyword} className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
              <h3 className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Recent Posts</h3>
              <div className="mt-5 space-y-4">
                {recentPosts.map((item) => (
                  <Link key={item.slug} href={blogPath(item.slug)} className="block text-sm font-semibold leading-6 text-foreground transition-colors hover:text-primary">
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
              <h3 className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Our Products</h3>
              <div className="mt-5 divide-y divide-border">
                {[
                  ['Chain Link Fence', '/products/chain-link-fence'],
                  ['Welded Mesh Fence', '/products/welded-mesh-fence'],
                  ['Anti-Climb 358 Fence', '/products/anti-climb-358-fence'],
                  ['Temporary Fence Panels', '/products/temporary-fence-panels'],
                  ['Barbed Wire', '/products/barbed-wire'],
                  ['Razor Wire', '/products/razor-wire'],
                ].map(([label, href]) => (
                  <Link key={href} href={href} className="block py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-sm bg-primary p-6 text-white shadow-sm">
              <h3 className="text-xl font-extrabold">Need a fencing quote?</h3>
              <p className="mt-3 text-sm leading-6 text-white/90">Share your fence length, height, location and installation scope for a quick quotation.</p>
              <Button asChild className="mt-5 w-full bg-white text-primary hover:bg-white/90">
                <Link href="/contact">Get a Quote</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
    </>
  );
}
