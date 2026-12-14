import Link from "next/link";
import { siteUrl } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function Breadcrumbs({ name, path }: { name: string; path: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 text-sm text-on-surface-variant">
      <Link href="/" className="hover:text-primary-fixed">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{name}</span>
      <JsonLd data={{
        "@type": "BreadcrumbList",
        "@id": siteUrl + path + "#breadcrumbs",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
          { "@type": "ListItem", position: 2, name, item: siteUrl + path },
        ],
      }} />
    </nav>
  );
}
