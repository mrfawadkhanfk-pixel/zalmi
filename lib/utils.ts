/** Join class names, dropping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Format a PKR amount the way the storefront displays it, e.g. "Rs 5,500". */
export function formatPrice(amount: number): string {
  return `Rs ${amount.toLocaleString("en-US")}`;
}

/** Build a wa.me deep link with a prefilled message. */
export function whatsappLink(number: string, message: string): string {
  const digits = number.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Whether a nav href matches the current pathname (for active highlighting). */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("#") || href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Turn a heading into a stable anchor id. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
