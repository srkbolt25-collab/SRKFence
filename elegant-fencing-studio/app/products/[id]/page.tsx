import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import { cache } from 'react';
import { ObjectId } from 'mongodb';
import ProductDetailsPage from '@/components/pages/ProductDetailsPage';
import StructuredData from '@/components/StructuredData';
import { catalogueAliases, catalogueProfile } from '@/lib/catalogueSeo';
import ProductRouteClientPage from '@/components/pages/ProductRouteClientPage';
import ProductSeoLandingPage from '@/components/pages/ProductSeoLandingPage';
import PvcCoatedChainLinkPage from '@/components/pages/PvcCoatedChainLinkPage';
import { getDatabase } from '@/lib/mongodb';
import { getProductSlug, slugifyProductName } from '@/lib/productSlug';
import { buildBreadcrumbSchema, buildServiceSchema, buildSeoMetadata, getProductKeywordSet, getProductSeoBySlug, productSeoPages, siteUrl } from '@/lib/seo';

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

const getActiveDatabaseProductBySlug = cache(async (rawSlug: string) => {
  try {
    const decodedSlug = decodeURIComponent(rawSlug);
    const normalizedSlug = slugifyProductName(decodedSlug);
    if (!normalizedSlug) return null;

    const db = await getDatabase();
    const productsCollection = db.collection('products');

    if (ObjectId.isValid(decodedSlug)) {
      const byId = await productsCollection.findOne({ _id: new ObjectId(decodedSlug), status: 'Active' });
      if (byId) return byId;
    }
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
});

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const staticProduct = getProductSeoBySlug(catalogueAliases[params.id] || params.id);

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
  const profile = catalogueProfile(slug);
  const title = profile ? profile.slug.startsWith('galvanized-steel-pvc-coated-3d') ? 'GI & PVC Coated 3D Welded Mesh Fence UAE' : profile.slug.startsWith('ppgi-steel-fence') ? 'PPGI Steel Perimeter Fence Panels UAE' : `${profile.label} UAE & GCC` : dbProduct.metaTitle || dbProduct.title || dbProduct.name || 'SRK Fence Product';
  const description =
    profile?.description || dbProduct.metaDescription ||
    dbProduct.subtitle ||
    descriptionToText(dbProduct.description).slice(0, 160) ||
    'Explore product specifications and request a project quotation from SRK Fence.';
  const keywords = splitKeywords(dbProduct.focusKeywords, dbProduct.metaKeywords);
  const image = (profile && 'image' in profile ? profile.image : undefined) || dbProduct.ogImage || dbProduct.images?.[0] || dbProduct.image;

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
      canonical: profile ? `${siteUrl}/products/${slug}` : dbProduct.canonicalUrl || `${siteUrl}/products/${slug}`,
    },
    robots: {
      index: !robotsMeta.includes('noindex'),
      follow: !robotsMeta.includes('nofollow'),
    },
    openGraph: {
      ...(metadata.openGraph || {}),
      title: profile ? title : dbProduct.ogTitle || title,
      description: profile ? description : dbProduct.ogDescription || description,
      url: `${siteUrl}/products/${slug}`,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: dbProduct.twitterCard || 'summary_large_image',
      title: profile ? title : dbProduct.twitterTitle || dbProduct.ogTitle || title,
      description: profile ? description : dbProduct.twitterDescription || dbProduct.ogDescription || description,
      images: dbProduct.twitterImage || image ? [dbProduct.twitterImage || image] : undefined,
    },
  };
}

export default async function ProductIdPage({ params }: { params: { id: string } }) {
  const alias = catalogueAliases[params.id];
  if (alias) permanentRedirect(`/products/${alias}`);
  const product = getProductSeoBySlug(params.id);

  if (product?.slug === 'pvc-coated-chain-link-fence') {
    return <PvcCoatedChainLinkPage product={product} />;
  }

  if (product) {
    if (product.slug === 'welded-mesh-fence') {
      return <ProductSeoLandingPage product={{ ...product, intro: product.intro + ' The current catalogue includes square welded mesh and galvanized steel PVC-coated 3D V-bending welded panels. Compare GI (galvanized) and PVC-coated options by wire diameter, opening, zinc/coating requirement and exposure. For an MS (mild steel) welded mesh specification, confirm the required steel grade and finish separately in the RFQ; untreated mild steel and galvanized mesh are not interchangeable outdoors.' }} />;
    }
    if (product.slug === 'eco-pvc-hoarding-fence') {
      const images = ["https://res.cloudinary.com/dx9swmsqj/image/upload/v1778955898/srkfence/products/utk2zekmsoaepmkpdzio.jpg", "https://res.cloudinary.com/dx9swmsqj/image/upload/v1778955898/srkfence/products/at0nxbcdw8cbffuraeqv.jpg", "https://res.cloudinary.com/dx9swmsqj/image/upload/v1778955898/srkfence/products/fkcqzcftfxeblxtulumg.jpg", "https://res.cloudinary.com/dx9swmsqj/image/upload/v1778955898/srkfence/products/uhrpk6338a7f7lmdf9pn.jpg", "https://res.cloudinary.com/dx9swmsqj/image/upload/v1778955898/srkfence/products/jrfgzat3xyi2kr20qy8w.jpg"];
      return <ProductSeoLandingPage product={{
        ...product,
        intro: product.intro + ' The SRK ECO PVC Hoarding Fence System catalogue describes a welded steel mesh structure with a PVC-coated protective layer. Confirm the required screening, wind exposure, panel construction and site support details in the quotation.',
        imageGallery: images.length ? images.map((src: string, index: number) => ({ src, alt: `SRK ECO PVC Hoarding Fence System catalogue image ${index + 1}`, caption: 'SRK ECO PVC Hoarding Fence System' })) : product.imageGallery,
      }} />;
    }
    return <ProductSeoLandingPage product={product} />;
  }

  const dbProduct = await getActiveDatabaseProductBySlug(params.id);
  if (dbProduct) {
    const id = dbProduct._id.toString();
    const slug = getProductSlug({ slug: dbProduct.slug, canonicalUrl: dbProduct.canonicalUrl, title: dbProduct.title, name: dbProduct.name, id });
    if (slug !== params.id) permanentRedirect(`/products/${slug}`);
    const profile = catalogueProfile(slug);
    const sections = profile && 'sections' in profile ? profile.sections : undefined;
    const fallbackImage = profile && 'image' in profile ? profile.image : undefined;
    // Pass only the public detail fields, not the raw Mongo document.
    const publicProduct = JSON.parse(JSON.stringify({
      id, title: dbProduct.title || dbProduct.name, name: dbProduct.name,
      subtitle: dbProduct.subtitle, description: sections || dbProduct.description,
      images: dbProduct.images?.length ? dbProduct.images : fallbackImage ? [fallbackImage] : dbProduct.image ? [dbProduct.image] : [],
      features: dbProduct.features, technicalInfoTabs: dbProduct.technicalInfoTabs,
      specifications: dbProduct.specifications, panelVariations: dbProduct.panelVariations,
      bimObjects: dbProduct.bimObjects, applications: dbProduct.applications,
      category: dbProduct.category, price: dbProduct.price, metaTitle: dbProduct.metaTitle,
      metaDescription: dbProduct.metaDescription, focusKeywords: dbProduct.focusKeywords, metaKeywords: dbProduct.metaKeywords,
    }));
    return <>
      <StructuredData data={[
        buildBreadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: profile?.label || publicProduct.title, href: `/products/${slug}` }]),
        ...(profile ? [buildServiceSchema(profile.label, profile.description, `/products/${slug}`)] : []),
      ]} />
      <ProductDetailsPage key={id} productId={id} initialProduct={publicProduct} catalogueSlug={slug} />
    </>;
  }
  return <ProductRouteClientPage params={params} />;
}

