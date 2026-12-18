export const slugifyProductName = (value: string): string => {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

type ProductSlugSource = {
  slug?: string;
  canonicalUrl?: string;
  title?: string;
  name?: string;
  id?: string;
};

const getCanonicalProductSlug = (canonicalUrl?: string): string => {
  if (!canonicalUrl) return "";

  try {
    const parsed = new URL(canonicalUrl, "https://www.srkfencing.com");
    const parts = parsed.pathname.split("/").filter(Boolean);
    const productsIndex = parts.findIndex((part) => part.toLowerCase() === "products");
    if (productsIndex >= 0 && parts[productsIndex + 1]) {
      return slugifyProductName(decodeURIComponent(parts[productsIndex + 1]));
    }
  } catch {
    // Ignore malformed canonical URLs and fall back to the title/name.
  }

  return "";
};

export const getProductSlug = (product: ProductSlugSource): string => {
  const explicitSlug = slugifyProductName(product.slug || "");
  if (explicitSlug) return explicitSlug;

  const canonicalSlug = getCanonicalProductSlug(product.canonicalUrl);
  if (canonicalSlug) return canonicalSlug;

  const source = product.title || product.name || "";
  const generatedSlug = slugifyProductName(source);
  return generatedSlug || (product.id ?? "");
};
