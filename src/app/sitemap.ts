import type { MetadataRoute } from "next";
import { products } from "@/lib/catalogue";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/shop`, priority: 0.9 },
    { url: `${site.url}/contact`, priority: 0.7 },
    ...products.map((product) => ({ url: `${site.url}/shop/${product.slug}`, priority: 0.6 })),
  ];
}
