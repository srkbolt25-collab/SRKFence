import type { Metadata } from 'next';
import ProductRouteClientPage from '@/components/pages/ProductRouteClientPage';
import ProductSeoLandingPage from '@/components/pages/ProductSeoLandingPage';
import PvcCoatedChainLinkPage from '@/components/pages/PvcCoatedChainLinkPage';
import { getDatabase } from '@/lib/mongodb';
import { getProductSlug, slugifyProductName } from '@/lib/productSlug';
import { buildSeoMetadata, getProductKeywordSet, getProductSeoBySlug, productSeoPages, siteUrl } from '@/lib/seo';

export function generateStaticParams() {
  return productSeoPages.map((product) => ({ id: product.slug }));
}

const descriptionToText = (description: unknown): string => {
  if (typeof description === 'string') return description.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (Array.isArray(description)) {
    return description
      .map((section: any) => `${section?.title || ''} ${section?.content || ''}`)
      .join(' ')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  return '';
};

const splitKeywords = (...values: Array<string | undefined>) =>
  values
    .flatMap((value) => (value || '').split(','))
    .map((value) => value.trim())
    .filter(Boolean);

async function getActiveDatabaseProductBySlug(rawSlug: string) {
  try {
    const decodedSlug = decodeURIComponent(rawSlug);
    const normalizedSlug = slugifyProductName(decodedSlug);
    if (!normalizedSlug) return null;

    const db = await getDatabase();
    const productsCollection = db.collection('products');

    const byStoredSlug = await productsCollection.findOne({
      slug: normalizedSlug,
      status: 'Active',
    });
    if (byStoredSlug) return byStoredSlug;

    const legacyProducts = await productsCollection
      .find({ status: 'Active', $or: [{ slug: { $exists: false } }, { slug: '' }, { slug: null }] })
      .toArray();

    return legacyProducts.find((product: any) =>
      getProductSlug({
        canonicalUrl: product.canonicalUrl,
        title: product.title,
        name: product.name,
        id: product._id.toString(),
      }) === normalizedSlug
    ) || null;
  } catch (error) {
    console.error('Product metadata lookup error:', error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const staticProduct = getProductSeoBySlug(params.id);

  if (staticProduct) {
    return buildSeoMetadata({
      title: staticProduct.metaTitle,
      description: staticProduct.metaDescription,
      path: `/products/${staticProduct.slug}`,
      keywords: getProductKeywordSet(staticProduct),
      image: staticProduct.image,
      intent: `${staticProduct.name} product/service page for supplier searches, RFQs, specifications and UAE/GCC project buyers.`,
    });
  }

  const dbProduct: any = await getActiveDatabaseProductBySlug(params.id);
  if (!dbProduct) {
    return {
      title: 'Products',
      description: 'Explore SRK Fence products and request a project quotation.',
    };
  }

  const slug = getProductSlug({
    slug: dbProduct.slug,
    canonicalUrl: dbProduct.canonicalUrl,
    title: dbProduct.title,
    name: dbProduct.name,
    id: dbProduct._id.toString(),
  });
  const title = dbProduct.metaTitle || dbProduct.title || dbProduct.name || 'SRK Fence Product';
  const description =
    dbProduct.metaDescription ||
    dbProduct.subtitle ||
    descriptionToText(dbProduct.description).slice(0, 160) ||
    'Explore product specifications and request a project quotation from SRK Fence.';
  const keywords = splitKeywords(dbProduct.focusKeywords, dbProduct.metaKeywords);
  const image = dbProduct.ogImage || dbProduct.images?.[0] || dbProduct.image;

  const metadata = buildSeoMetadata({
    title,
    description,
    path: `/products/${slug}`,
    keywords,
    image,
    intent: `${dbProduct.title || dbProduct.name} specification product page for UAE/GCC project buyers and RFQ enquiries.`,
  });

  const robotsMeta = String(dbProduct.robotsMeta || 'index, follow').toLowerCase();

  return {
    ...metadata,
    alternates: {
      canonical: dbProduct.canonicalUrl || `${siteUrl}/products/${slug}`,
    },
    robots: {
      index: !robotsMeta.includes('noindex'),
      follow: !robotsMeta.includes('nofollow'),
    },
    openGraph: {
      ...(metadata.openGraph || {}),
      title: dbProduct.ogTitle || title,
      description: dbProduct.ogDescription || description,
      url: `${siteUrl}/products/${slug}`,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: dbProduct.twitterCard || 'summary_large_image',
      title: dbProduct.twitterTitle || dbProduct.ogTitle || title,
      description: dbProduct.twitterDescription || dbProduct.ogDescription || description,
      images: dbProduct.twitterImage || image ? [dbProduct.twitterImage || image] : undefined,
    },
  };
}

export default function ProductIdPage({ params }: { params: { id: string } }) {
  const product = getProductSeoBySlug(params.id);

  if (product?.slug === 'pvc-coated-chain-link-fence') {
    return <PvcCoatedChainLinkPage product={product} />;
  }

  if (product) {
    return <ProductSeoLandingPage product={product} />;
  }

  return <ProductRouteClientPage params={params} />;
}
