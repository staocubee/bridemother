import Image from "next/image";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { isAdmin } from "@/lib/auth";
import { formatPrice, productImage } from "@/lib/catalogue";
import { categoryLabel } from "@/lib/content";
import { readContent, readProducts, storageConfigured } from "@/lib/store";

export default async function AdminHome({ searchParams }: PageProps<"/admin">) {
  if (!(await isAdmin())) return null;
  const { saved, deleted } = await searchParams;
  const [products, { categories }] = await Promise.all([readProducts(), readContent()]);

  return (
    <>
      {!storageConfigured() && (
        <p role="alert" className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm">
          Storage is not set up, so changes cannot be saved yet. What you see is the starting content.
        </p>
      )}
      {(saved || deleted) && (
        <p role="status" className="mt-6 rounded-xl border border-green-300 bg-green-50 p-4 text-sm">
          {saved ? "Saved. The shop is updated." : "Item deleted."}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-semibold">
          {products.length} {products.length === 1 ? "item" : "items"}
        </h1>
        <Link href="/admin/products/new" className="btn btn-primary">
          Add an item
        </Link>
      </div>

      <ul className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
        {products.map((product) => (
          <li key={product.slug} className="flex flex-wrap items-center gap-4 p-4">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-sand">
              <Image src={productImage(product)} alt="" fill sizes="64px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{product.name}</p>
              <p className="text-sm text-ink-soft">
                {product.ref} · {categoryLabel(categories, product.category)} · {formatPrice(product)}
                {product.featured ? " · On home page" : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href={`/admin/products/edit?item=${product.slug}`} className="btn btn-outline px-4 py-2">
                Edit
              </Link>
              <DeleteButton slug={product.slug} name={product.name} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
