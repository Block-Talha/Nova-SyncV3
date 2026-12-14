import type { Metadata } from "next";

export const siteUrl = "https://www.novasyncservices.online";
export const siteName = "Nova Sync Services";
export const organizationId = siteUrl + "/#organization";

const image = {
  url: `${siteUrl}/nova-sync-glass-v1.jpg`,
  alt: "Nova Sync beside a hand holding a glass logo card in soft lime light",
};

export const socialPreview = {
  openGraph: {
    siteName,
    type: "website",
    images: [{ ...image, secureUrl: image.url, type: "image/jpeg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: [image] },
} satisfies Metadata;

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const socialTitle = `${title} | ${siteName}`;

  return {
    // The root layout's title template only applies to child segments.
    title: path === "/" ? { absolute: socialTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: { ...socialPreview.openGraph, title: socialTitle, description, url: path },
    twitter: { ...socialPreview.twitter, title: socialTitle, description },
  };
}
