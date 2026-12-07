import { AddCategoryForm, CategoryRow } from "@/components/admin/CategoryForms";
import { isAdmin } from "@/lib/auth";
import { readContent, readProducts } from "@/lib/store";

export default async function CategoriesPage({ searchParams }: PageProps<"/admin/categories">) {
  if (!(await isAdmin())) return null;
  const { saved, deleted } = await searchParams;
  const [{ categories }, products] = await Promise.all([readContent(), readProducts()]);

  return (
    <>
      <h1 className="mt-8 font-display text-3xl font-semibold">Categories</h1>
      <p className="mt-1 text-sm text-ink-soft">The groups shoppers can filter the shop by.</p>
      {(saved || deleted) && (
        <p role="status" className="mt-6 max-w-2xl rounded-xl border border-green-300 bg-green-50 p-4 text-sm">
          {saved ? "Saved. The shop is updated." : "Category deleted."}
        </p>
      )}

      <ul className="mt-8 max-w-2xl space-y-3">
        {categories.map((category) => (
          <li key={category.id} className="rounded-2xl border border-line bg-white p-4">
            <CategoryRow category={category} itemCount={products.filter((p) => p.category === category.id).length} />
          </li>
        ))}
      </ul>

      <div className="mt-8 max-w-2xl rounded-2xl border border-line bg-white p-5">
        <h2 className="font-display text-xl font-semibold">Add a category</h2>
        <AddCategoryForm />
      </div>
    </>
  );
}
