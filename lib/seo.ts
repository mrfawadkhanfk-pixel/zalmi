import type { Metadata } from "next";
import { site } from "./site";

interface BuildMetadataArgs {
  title: string;
  description: string;
  /** Relative canonical path, e.g. "/shop". Resolved against metadataBase. */
  path: string;
  noindex?: boolean;
  ogType?: "website" | "article";
}

/**
 * Reusable page metadata: unique title (verbatim), description, canonical,
 * Open Graph and Twitter cards, and robots directives.
 */
export function buildMetadata({
  title,
  description,
  path,
  noindex = false,
  ogType = "website",
}: BuildMetadataArgs): Metadata {
  return {
    // `absolute` uses the title verbatim, bypassing the layout title template.
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: ogType,
      url: path,
      siteName: site.name,
      title,
      description,
      locale: "en_PK",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: !noindex,
      follow: true,
    },
  };
}
