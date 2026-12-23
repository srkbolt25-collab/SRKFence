import SiteLayout from '@/components/SiteLayout';
import Link from 'next/link';

export default function BlogNotFound() {
  return (
    <SiteLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Blog Post Not Found</h1>
        <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
        <Link href="/blog" className="text-primary hover:underline">View All Blog Posts</Link>
      </div>
    </SiteLayout>
  );
}
