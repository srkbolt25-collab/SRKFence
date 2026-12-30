import { catalogueProfiles } from '@/lib/catalogueSeo';
import { weldedMeshVariantLinks } from '@/lib/weldedMeshVariants';
import type { MetadataRoute } from 'next';
import { countryPages, productSeoPages, siteUrl } from '@/lib/seo';
import { getAllGccLandingPaths } from '@/lib/gccPages';
import { getPublishedBlogPosts } from '@/lib/blog';
import { blogUrl } from '@/lib/blog-data';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const staticRoutes = [
  '',
  '/products',
  '/applications',
  '/countries',
  '/projects',
  '/blog',
  '/rfq',
  '/why-us',
  '/certifications',
  '/contact',
  '/privacy-policy',
  '/terms-of-use',
];

const applicationRoutes = [
  '/applications/residential-fencing',
  '/applications/commercial-industrial',
  '/applications/oil-gas-sector',
  '/applications/data-centers',
  '/applications/schools-public-parks',
  '/applications/farms-animal-enclosures',
  '/applications/boundary-security-fencing',
  '/applications/warehouses-logistic-centers',
  '/applications/country-border-fencing',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Lastmod should reflect real changes, never the time the sitemap is requested.
  const marketContentUpdated = '2026-12-29';
  const giChainLinkUpdated = '2026-12-30';
  const meshUpdated = '2026-12-30';
  const meshRoutes = new Set(['/products', '/products/welded-mesh-fence', ...weldedMeshVariantLinks.map(item => item.href), ...countryPages.map(country => `/countries/${country.slug}/welded-mesh-fence`)]);
  const productRoutes = [...productSeoPages, ...catalogueProfiles].map((product) => `/products/${product.slug}`);
  const baseCountryRoutes = countryPages.map((country) => `/countries/${country.slug}`);
  const gccLandingRoutes = getAllGccLandingPaths();
  const routes = Array.from(new Set([...staticRoutes, ...productRoutes, ...applicationRoutes, ...baseCountryRoutes, ...gccLandingRoutes]));

  const siteRoutes = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    ...(meshRoutes.has(route) ? { lastModified: meshUpdated } : route.startsWith('/countries/') || route.startsWith('/products/') || route.startsWith('/applications/') ? { lastModified: route === '/products/gi-chain-link-fence' || /^\/countries\/[^/]+\/chain-link-fence$/.test(route) ? giChainLinkUpdated : marketContentUpdated } : {}),
    changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1 : route.startsWith('/countries') ? 0.9 : route.startsWith('/products') ? 0.85 : 0.7,
  }));
  const blogPosts = await getPublishedBlogPosts();
  return [...siteRoutes, ...blogPosts.map(post => ({
    url: blogUrl(post.slug),
    ...(post.dateModified || post.date ? { lastModified: post.dateModified || post.date } : {}),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))];
}

