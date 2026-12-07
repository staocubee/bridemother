import type { Metadata } from "next";
import { ShopGrid } from "@/components/ShopGrid";
import { getContent, getProducts } from "@/lib/store";

export async function generateMetadata(): Promise<Metadata> {
  const { shop } = await getContent();
  return { title: "Shop", description: shop.intro, alternates: { canonical: "/shop" } };
}

export default async function ShopPage() {
  const [products, { shop, categories }] = await Promise.all([getProducts(), getContent()]);
  return (
    <div className="container-page py-14">
      <p className="eyebrow">Shop</p>
      <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-5xl">{shop.heading}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{shop.intro}</p>
      <div className="mt-10">
        <ShopGrid products={products} categories={categories} />
      </div>
    </div>
  );
}
