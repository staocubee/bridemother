import { ProductForm } from "@/components/admin/ProductForm";
import { isAdmin } from "@/lib/auth";
import { readContent } from "@/lib/store";

export default async function NewProductPage() {
  if (!(await isAdmin())) return null;
  const { categories } = await readContent();
  return (
    <>
      <h1 className="mt-8 font-display text-3xl font-semibold">Add an item</h1>
      <ProductForm categories={categories} />
    </>
  );
}
