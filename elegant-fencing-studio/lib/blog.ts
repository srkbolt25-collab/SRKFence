// Server-side published blog data access, shared by metadata, listing, detail and sitemap.
import { cache } from 'react';
import { getDatabase } from '@/lib/mongodb';
import { mergePublishedBlogPosts } from '@/lib/blog-data';
import automatedBlogPosts from '../content/automated-blog-posts';

export const getPublishedBlogPosts = cache(async () => {
  // Permit local development of the 16 historical articles without database credentials.
  // Never silently return an incomplete sitemap/false 404 on a production DB failure.
  if (process.env.NODE_ENV === 'development' && !process.env.MONGODB_URI) {
    return mergePublishedBlogPosts([], automatedBlogPosts);
  }
  const db = await getDatabase();
  const rows = await db.collection('blog').find(
    { status: { $in: ['Published', 'Draft'] } },
    { projection: {
      slug: 1, status: 1, title: 1, description: 1, image: 1,
      category: 1, readTime: 1, date: 1, content: 1, keywords: 1,
      metaTitle: 1, metaDescription: 1, updatedAt: 1,
    } },
  ).sort({ createdAt: -1, _id: -1 }).toArray();
  return mergePublishedBlogPosts(rows, automatedBlogPosts);
});
