import type { Metadata } from "next";
import { ShopGrid } from "@/components/ShopGrid";
import { getProducts } from "@/lib/store";

export const metadata: Metadata = {
  title: "Shop African outfits, head wraps and fabrics",
  description:
    "Browse gowns, kaftans, agbada sets, gele head ties, scarves and fabrics from Bride Mother Africa in Tampa. Message us on WhatsApp for prices and sizes.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <div className="container-page py-14">
      <p className="eyebrow">Shop</p>
      <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-5xl">The collection</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
        A look at what is in the store. Stock changes often, so open a piece and message us on WhatsApp for the price,
        sizes and what is available today.
      </p>
      <div className="mt-10">
        <ShopGrid products={products} />
      </div>
    </div>
  );
}
