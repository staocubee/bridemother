import Image from "next/image";
import Link from "next/link";
import { categoryLabel, formatPrice, productImage, type Product } from "@/lib/catalogue";

export function ProductCard({ product, sizes }: { product: Product; sizes?: string }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
        <Image
          src={productImage(product)}
          alt={product.name}
          fill
          sizes={sizes ?? "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
        {categoryLabel(product.category)}
      </p>
      <h3 className="mt-1 font-display text-lg leading-snug font-semibold group-hover:text-brand-deep">{product.name}</h3>
      <p className="mt-1 text-sm text-ink-soft">{formatPrice(product)}</p>
    </Link>
  );
}
