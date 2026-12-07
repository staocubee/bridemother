import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/store";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/shop`, priority: 0.9 },
    { url: `${siteUrl}/contact`, priority: 0.7 },
    ...products.map((product) => ({ url: `${siteUrl}/shop/${product.slug}`, priority: 0.6 })),
  ];
}
