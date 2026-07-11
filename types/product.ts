export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: "PKR";
  images: ProductImage[];
  /** The primary Seed for breadcrumbs/canonical context. Falls back to collectionSlugs[0]. */
  primaryCollectionSlug?: string;
  /** The Node this product belongs to, when one exists (e.g. "imran-khan"). */
  nodeSlug?: string;
  /** Style + merchandising collections this product belongs to (e.g. "norozi-chappal"). */
  collectionSlugs: string[];
  style: string;
  color: string;
  material: string;
  sole: string;
  sizes: string[];
  inStock: boolean;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  onSale?: boolean;
  /** Extended detail used on the product page. */
  construction: string;
  fit: string;
  care: string;
  /** Optional seeded social proof — see getProductReviews() for the fallback. */
  rating?: number;
  reviewCount?: number;
}
