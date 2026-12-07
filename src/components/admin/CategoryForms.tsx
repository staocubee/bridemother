"use client";

import { useActionState } from "react";
import { addCategory, deleteCategory, renameCategory } from "@/app/admin/actions";
import type { Category } from "@/lib/content";

const input =
  "w-full rounded-xl border border-line bg-white px-4 py-2.5 text-base text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

function Problem({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-2 text-sm font-medium text-red-700">
      {message}
    </p>
  );
}

export function CategoryRow({ category, itemCount }: { category: Category; itemCount: number }) {
  const [renameState, rename, renaming] = useActionState(renameCategory, undefined);
  const [deleteState, remove, deleting] = useActionState(deleteCategory, undefined);

  return (
    <>
      <div className="flex flex-wrap items-end gap-3">
        <form action={rename} className="flex min-w-0 flex-1 basis-72 items-end gap-3">
          <input type="hidden" name="id" value={category.id} />
          <div className="min-w-0 flex-1">
            <label htmlFor={`category-${category.id}`} className="text-xs font-semibold text-ink-soft">
              Name · {itemCount} {itemCount === 1 ? "item" : "items"}
            </label>
            <input id={`category-${category.id}`} name="label" required maxLength={40} defaultValue={category.label} className={`mt-1 ${input}`} />
          </div>
          <button type="submit" disabled={renaming} className="btn btn-outline px-4 py-2.5 disabled:opacity-60">
            {renaming ? "Saving…" : "Save"}
          </button>
        </form>
        <form
          action={remove}
          onSubmit={(event) => {
            if (!window.confirm(`Delete the category "${category.label}"?`)) event.preventDefault();
          }}
        >
          <input type="hidden" name="id" value={category.id} />
          <button
            type="submit"
            disabled={deleting}
            className="btn border border-red-200 px-4 py-2.5 text-red-700 hover:border-red-700 hover:bg-red-700 hover:text-white disabled:opacity-60"
          >
            Delete
          </button>
        </form>
      </div>
      <Problem message={renameState?.error ?? deleteState?.error} />
    </>
  );
}

export function AddCategoryForm() {
  const [state, action, pending] = useActionState(addCategory, undefined);
  return (
    <form action={action} className="mt-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1 basis-64">
          <label htmlFor="new-category" className="text-xs font-semibold text-ink-soft">
            Name
          </label>
          <input id="new-category" name="label" required maxLength={40} className={`mt-1 ${input}`} />
        </div>
        <button type="submit" disabled={pending} className="btn btn-primary py-2.5 disabled:opacity-60">
          {pending ? "Adding…" : "Add category"}
        </button>
      </div>
      <Problem message={state?.error} />
    </form>
  );
}
