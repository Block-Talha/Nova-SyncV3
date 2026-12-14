import type { MetadataRoute } from "next";
import { publicPaths } from "@/lib/public-paths";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: path === "/" ? siteUrl : siteUrl + path }));
}
