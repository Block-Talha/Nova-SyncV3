import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { servicePages } from "@/lib/service-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/pricings", ...servicePages.map(({ slug }) => `/services/${slug}`)];
  return paths.map((path) => ({ url: siteUrl + path }));
}
