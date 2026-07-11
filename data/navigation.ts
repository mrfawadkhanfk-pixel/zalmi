import { routes } from "@/lib/routes";
import { getCollectionBySlug, getProductsByCollection } from "@/data/collections";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface MegaColumn {
  heading: string;
  links: NavLink[];
}

export interface ShopMenu {
  /** Accessible label for the mega-menu region. */
  label: string;
  columns: MegaColumn[];
}

export interface PrimaryNavItem {
  label: string;
  href: string;
  /** Present only on the "Shop" item — turns it into a mega-menu trigger. */
  mega?: ShopMenu;
}

/** A style link only appears in navigation once its collection has this many products. */
const MIN_PRODUCTS_FOR_NAV = 2;

/**
 * Canonical order and labels for the "Shop by Style" column.
 * Optional styles (e.g. Zardari, Kohati) are listed here but only surface when
 * a matching collection record exists with enough products — so they are
 * data-driven, never hard-coded into the rendered menu.
 */
const STYLE_NAV_ORDER: { slug: string; label: string }[] = [
  { slug: "norozi-chappal", label: "Norozi Chappal" },
  { slug: "kaptaan-chappal", label: "Kaptaan Chappal" },
  { slug: "zalmi-chappal", label: "Zalmi Chappal" },
  { slug: "charsadda-chappal", label: "Charsadda Chappal" },
  { slug: "quetta-chappal", label: "Quetta Chappal" },
  { slug: "classic-chappal", label: "Classic Peshawari Chappal" },
  { slug: "panjedar-chappal", label: "Panjedar Chappal" },
  { slug: "zardari-chappal", label: "Zardari Chappal" },
  { slug: "kohati-chappal", label: "Kohati Chappal" },
];

function styleIsShoppable(slug: string): boolean {
  return (
    Boolean(getCollectionBySlug(slug)) &&
    getProductsByCollection(slug).length >= MIN_PRODUCTS_FOR_NAV
  );
}

/** "Shop by Style" links, generated from collection data. */
export function getShopByStyleLinks(): NavLink[] {
  const links: NavLink[] = [{ label: "All Peshawari Chappals", href: routes.shop() }];
  for (const style of STYLE_NAV_ORDER) {
    if (styleIsShoppable(style.slug)) {
      links.push({ label: style.label, href: routes.collection(style.slug) });
    }
  }
  return links;
}

const FEATURED_LINKS: NavLink[] = [
  { label: "New Arrivals", href: routes.collection("new-arrivals") },
  { label: "Best Sellers", href: routes.collection("best-sellers") },
  { label: "Sale", href: routes.collection("sale") },
  { label: "Size Guide", href: routes.sizeGuide() },
  { label: "Buying Guide", href: routes.buyingGuide() },
];

export function getShopMenu(): ShopMenu {
  return {
    label: "Shop menu",
    columns: [
      { heading: "Shop by Style", links: getShopByStyleLinks() },
      { heading: "Featured", links: FEATURED_LINKS },
    ],
  };
}

/** Primary header navigation. Call from a server component and pass the result to the client nav. */
export function getPrimaryNav(): PrimaryNavItem[] {
  return [
    { label: "Home", href: routes.home() },
    { label: "Shop", href: routes.shop(), mega: getShopMenu() },
    { label: "New Arrivals", href: routes.collection("new-arrivals") },
    { label: "Best Sellers", href: routes.collection("best-sellers") },
    { label: "Guides", href: routes.guides() },
    { label: "About", href: "/#story" },
    { label: "Contact", href: routes.contact() },
  ];
}

/** Footer link columns. */
export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Shop",
    links: [
      { label: "All Chappals", href: routes.shop() },
      { label: "Norozi Chappal", href: routes.collection("norozi-chappal") },
      { label: "Kaptaan Chappal", href: routes.collection("kaptaan-chappal") },
      { label: "Zalmi Chappal", href: routes.collection("zalmi-chappal") },
      { label: "Charsadda Chappal", href: routes.collection("charsadda-chappal") },
      { label: "Quetta Chappal", href: routes.collection("quetta-chappal") },
      { label: "Classic Chappal", href: routes.collection("classic-chappal") },
      { label: "Panjedar Chappal", href: routes.collection("panjedar-chappal") },
    ],
  },
  {
    heading: "Buying Help",
    links: [
      { label: "Price Guide", href: routes.priceGuide() },
      { label: "Size Guide", href: routes.sizeGuide() },
      { label: "Original vs Copy", href: routes.originalCopy() },
      { label: "Buying Guide", href: routes.buyingGuide() },
      { label: "Best Sellers", href: routes.collection("best-sellers") },
      { label: "Sale", href: routes.collection("sale") },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "Types of Chappal", href: routes.guide("types") },
      { label: "Style Guides", href: routes.guide("style") },
      { label: "Craftsmanship", href: routes.guide("heritage") },
      { label: "Care Guides", href: routes.guide("care") },
      { label: "Comparisons", href: routes.compare() },
      { label: "Contact", href: routes.contact() },
    ],
  },
];
