import { site, storeInfo } from "./site";
import { absoluteUrl, routes } from "./routes";
import { getProductCanonicalPath } from "./taxonomy";
import type { Product } from "@/types/product";
import type { Collection, CollectionNode } from "@/types/collection";
import type { Guide, FaqItem } from "@/types/content";

/**
 * JSON-LD node builders. Each returns a bare schema.org node (no @context);
 * the <JsonLd> component adds the context and wraps multiple nodes in @graph.
 * Never emit misleading schema — builders that lack real data return null.
 */

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    foundingDate: String(site.since),
    sameAs: [site.socials.instagram, site.socials.tiktok, site.socials.facebook],
    areaServed: { "@type": "Country", name: "Pakistan" },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: site.name,
    url: site.url,
    publisher: { "@id": absoluteUrl("/#organization") },
    inLanguage: "en-PK",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productSchema(product: Product) {
  const images = product.images
    .map((img) => img.src)
    .filter(Boolean)
    .map((src) => absoluteUrl(src));

  return {
    "@type": "Product",
    "@id": absoluteUrl(getProductCanonicalPath(product)),
    name: product.name,
    description: product.description,
    ...(images.length ? { image: images } : {}),
    sku: product.id,
    color: product.color,
    material: product.material,
    category: product.style,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: absoluteUrl(getProductCanonicalPath(product)),
      seller: { "@id": absoluteUrl("/#organization") },
    },
  };
}

export function itemListSchema(products: Product[], listPath: string) {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl(listPath)}#itemlist`,
    numberOfItems: products.length,
    itemListElement: products.map((product, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(getProductCanonicalPath(product)),
      name: product.name,
    })),
  };
}

export function collectionPageSchema(collection: Collection, path: string) {
  return {
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(path)}#collection`,
    name: collection.name,
    description: collection.description,
    url: absoluteUrl(path),
    isPartOf: { "@id": absoluteUrl("/#website") },
  };
}

export function nodePageSchema(node: CollectionNode, path: string) {
  return {
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(path)}#collection`,
    name: node.name,
    description: node.description,
    url: absoluteUrl(path),
    isPartOf: { "@id": absoluteUrl(routes.collection(node.parentSlug)) },
  };
}

export function articleSchema(guide: Guide, path: string) {
  return {
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    mainEntityOfPage: absoluteUrl(path),
    author: { "@type": "Organization", name: site.name },
    publisher: { "@id": absoluteUrl("/#organization") },
    inLanguage: "en-PK",
  };
}

export function faqPageSchema(faqs: FaqItem[]) {
  if (!faqs.length) return null;
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** LocalBusiness only when a real address is configured (see site.ts). */
export function localBusinessSchema() {
  if (!storeInfo.hasPhysicalStore || !storeInfo.streetAddress || !storeInfo.city) {
    return null;
  }
  return {
    "@type": "Store",
    "@id": absoluteUrl(`${routes.store()}#localbusiness`),
    name: site.name,
    url: absoluteUrl(routes.store()),
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: storeInfo.streetAddress,
      addressLocality: storeInfo.city,
      addressRegion: storeInfo.region ?? undefined,
      postalCode: storeInfo.postalCode ?? undefined,
      addressCountry: storeInfo.country,
    },
    ...(storeInfo.openingHours
      ? {
          openingHoursSpecification: storeInfo.openingHours.map((oh) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: oh.days,
            description: oh.hours,
          })),
        }
      : {}),
  };
}
