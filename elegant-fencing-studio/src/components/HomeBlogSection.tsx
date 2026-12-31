import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { getPublishedBlogPosts } from '@/lib/blog';
import { blogPath, formatBlogDate, isUnoptimizedBlogImage } from '@/lib/blog-data';

export default async function HomeBlogSection() {
  // Use the same published, date-sorted dataset as /blog, including automated posts.
  // Keep the rest of the homepage available if the blog database is temporarily unavailable.
  const homeBlogPosts = await getPublishedBlogPosts()
    .then((posts) => posts.slice(0, 3))
    .catch(() => {
      console.error('Unable to load latest homepage blog posts');
      return [];
    });
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Project Guides</span>
          </div>
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">Latest Fencing Blog Posts</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground sm:text-lg">
            Helpful buying guides for cost planning, supplier comparison and fence specifications.
          </p>
        </div>

        {homeBlogPosts.length === 0 && (
          <p className="text-center text-muted-foreground">Explore all our fencing guides on the blog.</p>
        )}
        <div className="grid grid-cols-2 gap-3 sm:gap-7 md:grid-cols-3">
          {homeBlogPosts.map((post) => (
            <article key={post.slug} className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-hover">
              <Link href={blogPath(post.slug)} className="block">
                <div className="relative aspect-[1200/628] w-full overflow-hidden bg-white">
                  <Image
                    src={post.image}
                    unoptimized={isUnoptimizedBlogImage(post.image)}
                    alt={post.title}
                    fill
                    className="object-contain object-center bg-white transition-transform duration-500 group-hover:scale-[1.01]"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
              </Link>
              <div className="p-3 sm:p-6">
                <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">{post.category}</div>
                <Link href={blogPath(post.slug)}>
                  <h3 className="text-sm font-extrabold leading-tight text-foreground transition-colors group-hover:text-primary sm:text-xl">
                    {post.title}
                  </h3>
                </Link>
                <p className="mt-2 line-clamp-3 text-xs leading-5 text-muted-foreground sm:mt-3 sm:text-sm sm:leading-6">{post.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  {post.date && <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {formatBlogDate(post.date)}
                  </span>}
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </span>
                </div>
                <Link href={blogPath(post.slug)} className="mt-3 inline-flex items-center text-xs font-bold text-primary hover:underline sm:mt-5 sm:text-sm">
                  Read Article <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild size="lg" className="rounded-xl bg-primary px-8 font-bold text-white hover:bg-primary/90">
            <Link href="/blog">
              View All Blog Posts
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
