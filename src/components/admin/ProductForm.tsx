"use client";

import Link from "next/link";
import { useState, useTransition, type ChangeEvent, type FormEvent } from "react";
import { saveProduct } from "@/app/admin/actions";
import { productImage, type Product } from "@/lib/catalogue";
import type { Category } from "@/lib/content";
import { shrinkPhoto, type ShrunkPhoto } from "@/lib/shrink";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const [photo, setPhoto] = useState<ShrunkPhoto | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  async function onPhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setError(null);
    if (!file) return setPhoto(null);
    try {
      setPhoto(await shrinkPhoto(file));
    } catch {
      setPhoto(null);
      setError("That photo could not be read. Try a JPG or PNG.");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    data.delete("photoFile");
    if (photo) {
      data.set("photo", photo.blob, "photo.jpg");
      data.set("width", String(photo.width));
      data.set("height", String(photo.height));
    }
    setError(null);
    startTransition(async () => {
      const result = await saveProduct(data);
      if (result?.error) setError(result.error);
    });
  }

  const preview = photo?.preview ?? (product ? productImage(product) : null);

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
      {product && <input type="hidden" name="slug" value={product.slug} />}

      <div className="space-y-5">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">
            Name
          </label>
          <input id="name" name="name" required maxLength={120} defaultValue={product?.name} className={field} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className="text-sm font-semibold">
              Category
            </label>
            <select id="category" name="category" required defaultValue={product?.category ?? categories[0]?.id} className={field}>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="price" className="text-sm font-semibold">
              Price in US dollars
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              defaultValue={product?.price}
              aria-describedby="price-help"
              className={field}
            />
            <p id="price-help" className="mt-1.5 text-xs text-ink-soft">
              Leave empty to show “Price on request”.
            </p>
          </div>
        </div>

        <div>
          <label htmlFor="description" className="text-sm font-semibold">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            maxLength={1000}
            defaultValue={product?.description}
            className={field}
          />
        </div>

        <label className="flex items-center gap-3 text-sm font-semibold">
          <input type="checkbox" name="featured" defaultChecked={product?.featured} className="size-5 accent-brand-deep" />
          Show on the home page
        </label>

        {error && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
            {pending ? "Saving…" : product ? "Save changes" : "Add item"}
          </button>
          <Link href="/admin" className="btn btn-outline">
            Cancel
          </Link>
        </div>
      </div>

      <div>
        <label htmlFor="photoFile" className="text-sm font-semibold">
          Photo
        </label>
        <div className="mt-1.5 overflow-hidden rounded-2xl border border-line bg-sand">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element -- local preview of a file not yet uploaded
            <img src={preview} alt="" className="h-auto w-full" />
          ) : (
            <p className="p-10 text-center text-sm text-ink-soft">No photo yet</p>
          )}
        </div>
        <input
          id="photoFile"
          name="photoFile"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={!product}
          onChange={onPhotoChange}
          className="mt-3 block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
        />
        {product && <p className="mt-1.5 text-xs text-ink-soft">Choose a file only if you want to replace the photo.</p>}
      </div>
    </form>
  );
}
