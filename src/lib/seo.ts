import type { Metadata } from "next";

export const siteUrl = "https://www.novasyncservices.online";
export const siteName = "Nova Sync Services";
export const organizationId = siteUrl + "/#organization";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const socialTitle = `${title} | ${siteName}`;
  const images = [{
    url: "/og-image.png",
    alt: "Nova Sync Services digital marketing and growth systems",
    width: 1200,
    height: 630,
  }];

  return {
    // The root layout's title template only applies to child segments.
    title: path === "/" ? { absolute: socialTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: socialTitle, description, url: path, siteName, type: "website", images },
    twitter: { card: "summary_large_image", title: socialTitle, description, images },
  };
}
