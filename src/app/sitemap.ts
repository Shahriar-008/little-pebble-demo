export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { LOCATIONS, SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/menu", "/order", "/catering", "/wholesale", "/locations", ...LOCATIONS.map((l) => `/locations/${l.slug}`), "/privacy-policy", "/terms", "/accessibility"];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}
