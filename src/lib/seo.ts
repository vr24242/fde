import type { Metadata } from "next";
import { site } from "./site";

const defaultImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };

/**
 * Metadata for one page: title, description, canonical URL, and matching Open Graph and X cards.
 * Every page uses this so share previews never fall back to the home page's title or URL.
 * Keep descriptions under about 160 characters; search engines cut the rest.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  absoluteTitle?: boolean;
}): Metadata {
  const images = [image ?? defaultImage];
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
