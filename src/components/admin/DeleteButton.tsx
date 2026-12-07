"use client";

import { deleteProduct } from "@/app/admin/actions";

export function DeleteButton({ slug, name }: { slug: string; name: string }) {
  return (
    <form
      action={deleteProduct}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) event.preventDefault();
      }}
    >
      <input type="hidden" name="slug" value={slug} />
      <button
        type="submit"
        className="btn border border-red-200 px-4 py-2 text-red-700 hover:border-red-700 hover:bg-red-700 hover:text-white"
      >
        Delete
      </button>
    </form>
  );
}
