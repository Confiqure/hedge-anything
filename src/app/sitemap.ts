import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// `output: "export"` builds this into out/sitemap.xml.
export const dynamic = "force-static";

/**
 * The one page. No `lastModified`: the build time is not when the page last
 * changed, and a sitemap whose dates are guesses teaches crawlers to ignore them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/` }];
}
