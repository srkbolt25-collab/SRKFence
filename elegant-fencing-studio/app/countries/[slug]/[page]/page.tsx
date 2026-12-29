import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GccMarketLandingPage from '@/components/pages/GccMarketLandingPage';
import PvcCoatedChainLinkPage from '@/components/pages/PvcCoatedChainLinkPage';
import { countryPages, getProductSeoBySlug } from '@/lib/seo';
import { buildRegionalMetadata } from '@/lib/countryMarketSeo';
import {
  gccApplicationPages,
  gccProductPages,
  getCountryApplicationKeywords,
  getCountryApplicationPage,
  getCountryProductKeywords,
  getCountryProductPage,
} from '@/lib/gccPages';

export function generateStaticParams() {
  return countryPages.flatMap((country) => [
    ...gccProductPages.map((product) => ({ slug: country.slug, page: product.slug })),
    ...gccApplicationPages.map((application) => ({ slug: country.slug, page: application.slug })),
  ]);
}

export async function generateMetadata({ params }: { params: { slug: string; page: string } }): Promise<Metadata> {
  const productResult = getCountryProductPage(params.slug, params.page);
  if (productResult) {
    const { country, productPage } = productResult;
    if (productPage.slug === 'pvc-coated-chain-link-fence') {
      return buildRegionalMetadata({
        title: `PVC Coated Chain Link Fence in ${country.country}`,
        description: `PVC coated galvanized chain link fence for industrial, commercial, residential, construction, agricultural and sports perimeter projects in ${country.country}.`,
        path: `/countries/${country.slug}/${productPage.slug}`,
        keywords: getCountryProductKeywords(country, productPage),
        image: productPage.image,
        intent: `PVC coated chain link fence product page for ${country.country} project RFQs, specifications, accessories and installation enquiries.`,
      }, country, productPage.slug, productPage.name);
    }

    const title = `${productPage.name} in ${country.country}`;
    return buildRegionalMetadata({
      title,
      description: productPage.summary,
      path: `/countries/${country.slug}/${productPage.slug}`,
      keywords: getCountryProductKeywords(country, productPage),
      image: productPage.image,
      intent: `${productPage.name} supplier landing page for ${country.country} buyer RFQs, secondary keywords and GCC project sourcing.`,
    }, country, productPage.slug, productPage.name);
  }

  const applicationResult = getCountryApplicationPage(params.slug, params.page);
  if (applicationResult) {
    const { country, applicationPage } = applicationResult;
    const title = `${applicationPage.name} in ${country.country}`;
    return buildRegionalMetadata({
      title,
      description: applicationPage.summary,
      path: `/countries/${country.slug}/${applicationPage.slug}`,
      keywords: getCountryApplicationKeywords(country, applicationPage),
      image: applicationPage.image,
      intent: `${applicationPage.name} landing page for ${country.country} application-based fencing buyer searches, secondary keywords and RFQ journeys.`,
    }, country, applicationPage.slug, applicationPage.name);
  }

  return { title: 'Page Not Found', robots: { index: false, follow: false } };
}

export default function CountrySegmentPage({ params }: { params: { slug: string; page: string } }) {
  const productResult = getCountryProductPage(params.slug, params.page);
  if (productResult) {
    if (productResult.productPage.slug === 'pvc-coated-chain-link-fence') {
      const product = getProductSeoBySlug('pvc-coated-chain-link-fence');
      if (!product) notFound();
      return <PvcCoatedChainLinkPage product={product} country={productResult.country} />;
    }

    return <GccMarketLandingPage type="product" country={productResult.country} productPage={productResult.productPage} />;
  }

  const applicationResult = getCountryApplicationPage(params.slug, params.page);
  if (applicationResult) {
    return <GccMarketLandingPage type="application" country={applicationResult.country} applicationPage={applicationResult.applicationPage} />;
  }

  notFound();
}
