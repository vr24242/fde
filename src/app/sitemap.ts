import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Static pages only. Open roles are linked from /roles, which search engines crawl. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "daily" | "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1),
    page("/hire", 0.9),
    page("/join", 0.9),
    page("/roles", 0.8, "daily"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
