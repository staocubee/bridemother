import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { isAdmin } from "@/lib/auth";
import { readContent, readProducts } from "@/lib/store";

export default async function EditProductPage({ searchParams }: PageProps<"/admin/products/edit">) {
  if (!(await isAdmin())) return null;
  const { item } = await searchParams;
  const product = (await readProducts()).find((p) => p.slug === item);
  if (!product) notFound();
  const { categories } = await readContent();

  return (
    <>
      <h1 className="mt-8 font-display text-3xl font-semibold">Edit item</h1>
      <p className="mt-1 text-sm text-ink-soft">Reference {product.ref}</p>
      <ProductForm product={product} categories={categories} />
    </>
  );
}
