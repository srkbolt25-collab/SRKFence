import SiteLayout from '@/components/SiteLayout';
import StructuredData from '@/components/StructuredData';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import Image from 'next/image';
import { buildItemListSchema, buildSeoMetadata, buildWebPageSchema, staticSeoProfiles, siteUrl } from '@/lib/seo';
import { getPublishedBlogPosts } from '@/lib/blog';
import { blogPath, buildBlogPosting, formatBlogDate, isUnoptimizedBlogImage } from '@/lib/blog-data';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const metadata = buildSeoMetadata(staticSeoProfiles.blog);

const trendingProducts = [
  { label: 'Chain Link Fence', href: '/products/chain-link-fence' },
  { label: 'Welded Mesh Fence', href: '/products/welded-mesh-fence' },
  { label: 'Anti-Climb 358 Fence', href: '/products/anti-climb-358-fence' },
  { label: 'Temporary Fence Panels', href: '/products/temporary-fence-panels' },
  { label: 'Barbed Wire', href: '/products/barbed-wire' },
  { label: 'Razor Wire', href: '/products/razor-wire' },
];

export default async function BlogPage() {
  const blogPosts = await getPublishedBlogPosts();
  const recentPosts = blogPosts.slice(0, 5);

  return (
    <>
      <StructuredData
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'SRK Fence Blog',
            description: staticSeoProfiles.blog.description,
            url: `${siteUrl}/blog`,
            inLanguage: 'en',
            publisher: {
              '@type': 'Organization',
              name: 'SRK Fence',
              url: siteUrl,
            },
            blogPost: blogPosts.map(buildBlogPosting),
          },
          buildWebPageSchema(
            staticSeoProfiles.blog.title,
            staticSeoProfiles.blog.description,
            '/blog',
            staticSeoProfiles.blog.keywords,
          ),
          buildItemListSchema(
            'SRK Fence fencing guides',
            blogPosts.map((post) => ({ label: post.title, href: blogPath(post.slug) })),
          ),
        ]}
      />
      <SiteLayout>
        <section className="border-b border-border/70 bg-white py-12 sm:py-16">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-bold uppercase tracking-[0.25em] text-primary">Blog</span>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                Fencing Blog & Project Guides
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
                Practical guides for fencing cost, supplier comparison, chain link specifications and project planning across Dubai, Abu Dhabi and the UAE.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-background py-12 sm:py-16">
          <div className="container mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
            <main>
                <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
                  {blogPosts.map((post) => {
                    const imageSrc = post.image;
                    return (
                      <article key={post.slug} className="group border-b border-border/70 pb-10">
                        <Link href={blogPath(post.slug)} className="block">
                          <div className="relative aspect-[1200/628] w-full overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-border/70">
                            <Image
                              src={imageSrc}
                              unoptimized={isUnoptimizedBlogImage(imageSrc)}
                              alt={post.title}
                              fill
                              className="object-contain object-center bg-white transition-transform duration-500 group-hover:scale-[1.01]"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 430px"
                            />
                          </div>
                        </Link>
                        <div className="mt-5">
                          <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                            {post.category}
                          </div>
                          <Link href={blogPath(post.slug)}>
                            <h2 className="text-2xl font-extrabold leading-tight text-foreground transition-colors group-hover:text-primary">
                              {post.title}
                            </h2>
                          </Link>
                          <p className="mt-4 text-[15px] leading-7 text-muted-foreground line-clamp-3">
                            {post.description}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
                            {post.date && <span className="inline-flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              {formatBlogDate(post.date)}
                            </span>}
                            <span className="inline-flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {post.readTime}
                            </span>
                          </div>
                          <Link href={blogPath(post.slug)} className="mt-4 inline-flex items-center text-sm font-bold text-primary hover:underline">
                            Read More <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
            </main>

            <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
                <h3 className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Search</h3>
                <div className="mt-5 flex rounded-sm border border-border bg-background px-3 py-2">
                  <input className="w-full bg-transparent text-sm outline-none" placeholder="Search articles..." />
                  <Search className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
                <h3 className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Our Trending Products</h3>
                <div className="mt-5 divide-y divide-border">
                  {trendingProducts.map((item) => (
                    <Link key={item.href} href={item.href} className="block py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
                <h3 className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Recent Posts</h3>
                <div className="mt-5 space-y-4">
                  {recentPosts.map((post) => (
                    <Link key={post.slug} href={blogPath(post.slug)} className="block text-sm font-semibold leading-6 text-foreground transition-colors hover:text-primary">
                      {post.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-sm bg-primary p-6 text-white shadow-sm">
                <h3 className="text-xl font-extrabold">Need fencing advice?</h3>
                <p className="mt-3 text-sm leading-6 text-white/90">Send your project details and our team will help you choose the right fencing system.</p>
                <Button asChild className="mt-5 w-full bg-white text-primary hover:bg-white/90">
                  <Link href="/contact">Request a Quote</Link>
                </Button>
              </div>
            </aside>
          </div>
        </section>
      </SiteLayout>
    </>
  );
}
