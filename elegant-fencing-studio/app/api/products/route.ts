import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { authenticateRequest } from '@/lib/middleware';
import { getProductSlug, slugifyProductName } from '@/lib/productSlug';
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().min(1),
  slug: z.string().optional(),
  title: z.string().min(1).optional(),
  subtitle: z.string().optional(),
  category: z.string().min(1),
  description: z.union([z.string(), z.array(z.object({
    title: z.string(),
    content: z.string(),
    layout: z.enum(['long', 'small']).optional(),
  }))]).optional(),
  price: z.string().optional(),
  displayOrder: z.number().int().nonnegative().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  focusKeywords: z.string().optional(),
  metaKeywords: z.string().optional(),
  canonicalUrl: z.string().optional(),
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
  ogImage: z.string().optional(),
  twitterCard: z.enum(['summary', 'summary_large_image']).optional(),
  twitterTitle: z.string().optional(),
  twitterDescription: z.string().optional(),
  twitterImage: z.string().optional(),
  robotsMeta: z.string().optional(),
  status: z.enum(['Active', 'Inactive']).default('Active'),
  image: z.string().optional(),
  images: z.array(z.string()).optional(),
  applications: z.array(z.string()).optional(),
  technicalInfoTabs: z.array(z.object({
    id: z.string(),
    name: z.string(),
    type: z.enum(['specifications', 'panelVariations', 'bimObjects', 'custom']),
    content: z.any(),
  })).optional(),
  specifications: z.union([z.string(), z.object({
    nominalHeight: z.string().optional(),
    panelDimensions: z.string().optional(),
    reinforcements: z.string().optional(),
    postLength: z.string().optional(),
    fixators: z.string().optional(),
    bolts: z.string().optional(),
    wireDiameter: z.string().optional(),
  }), z.array(z.any())]).optional(),
  panelVariations: z.union([z.string(), z.array(z.any())]).optional(),
  bimObjects: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const productsCollection = db.collection('products');

    const products = await productsCollection
      .find({})
      .sort({ category: 1, displayOrder: 1, createdAt: -1 })
      .toArray();

    return NextResponse.json({
      products: products.map((product) => ({
        id: product._id.toString(),
        slug: getProductSlug({
          slug: product.slug,
          canonicalUrl: product.canonicalUrl,
          title: product.title,
          name: product.name,
          id: product._id.toString(),
        }),
        name: product.name,
        title: product.title,
        subtitle: product.subtitle,
        category: product.category,
        description: product.description,
        price: product.price,
        displayOrder: typeof product.displayOrder === 'number' ? product.displayOrder : 9999,
        metaTitle: product.metaTitle,
        metaDescription: product.metaDescription,
        focusKeywords: product.focusKeywords,
        metaKeywords: product.metaKeywords,
        canonicalUrl: product.canonicalUrl,
        ogTitle: product.ogTitle,
        ogDescription: product.ogDescription,
        ogImage: product.ogImage,
        twitterCard: product.twitterCard,
        twitterTitle: product.twitterTitle,
        twitterDescription: product.twitterDescription,
        twitterImage: product.twitterImage,
        robotsMeta: product.robotsMeta,
        status: product.status,
        image: product.image,
        images: product.images || [],
        applications: product.applications || [],
        technicalInfoTabs: product.technicalInfoTabs || undefined,
        specifications: product.specifications || {},
        panelVariations: product.panelVariations,
        bimObjects: product.bimObjects,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
      })),
    });
  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await authenticateRequest(request);
    if (!payload) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const productData = productSchema.parse(body);

    const db = await getDatabase();
    const productsCollection = db.collection('products');

    const slug = getProductSlug({
      slug: productData.slug,
      canonicalUrl: productData.canonicalUrl,
      title: productData.title,
      name: productData.name,
    });

    if (!slug) {
      return NextResponse.json({ error: 'A valid product slug could not be generated' }, { status: 400 });
    }

    const slugCollision = await productsCollection.findOne({ slug: slugifyProductName(slug) });
    if (slugCollision) {
      return NextResponse.json({ error: 'A product with this slug already exists' }, { status: 409 });
    }

    const maxOrderProduct = await productsCollection.find({}).sort({ displayOrder: -1 }).limit(1).toArray();
    const nextOrder =
      typeof maxOrderProduct[0]?.displayOrder === 'number'
        ? maxOrderProduct[0].displayOrder + 1
        : 1;

    const storedProduct = {
      ...productData,
      slug,
      displayOrder: productData.displayOrder ?? nextOrder,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await productsCollection.insertOne(storedProduct);

    return NextResponse.json({
      id: result.insertedId.toString(),
      ...storedProduct,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      );
    }

    console.error('Create product error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
