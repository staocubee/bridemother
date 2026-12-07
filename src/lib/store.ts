/**
 * Where the catalogue is kept once it has been edited in the admin area.
 *
 * Vercel's servers cannot write to their own disk, so the list of items and any
 * uploaded photos live in Vercel Blob storage. Each save writes a new
 * catalogue file; the newest one is the live catalogue and a few older ones are
 * kept as backups.
 */
import { del, list, put } from "@vercel/blob";
import { cacheTag } from "next/cache";
import { defaultProducts, type Product } from "./catalogue";

export const CATALOGUE_TAG = "catalogue";
const CATALOGUE_PREFIX = "catalogue/";
const BACKUPS_TO_KEEP = 10;

export function storageConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

/** Reads the newest saved catalogue straight from storage. */
export async function readProducts(): Promise<Product[]> {
  if (!storageConfigured()) return defaultProducts;
  const { blobs } = await list({ prefix: CATALOGUE_PREFIX });
  if (blobs.length === 0) return defaultProducts;
  const newest = blobs.reduce((a, b) => (a.pathname > b.pathname ? a : b));
  const response = await fetch(newest.url, { cache: "no-store" });
  if (!response.ok) throw new Error(`Could not read the catalogue (${response.status})`);
  return (await response.json()) as Product[];
}

/** The catalogue as the public pages see it. Cached until the admin saves a change. */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  return readProducts();
}

/**
 * One item plus a few others from its category, for the item page. Cached per
 * item so that pages for items added after the site was built are looked up
 * fresh instead of from the list captured at build time.
 */
export async function getProductPage(slug: string): Promise<{ product: Product; related: Product[] } | null> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const products = await readProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) return null;
  const related = products.filter((p) => p.category === product.category && p.slug !== slug).slice(0, 4);
  return { product, related };
}

export async function writeProducts(products: Product[]): Promise<void> {
  await put(`${CATALOGUE_PREFIX}products-${Date.now()}.json`, JSON.stringify(products, null, 2), {
    access: "public",
    addRandomSuffix: true,
    contentType: "application/json",
  });
  const { blobs } = await list({ prefix: CATALOGUE_PREFIX });
  const old = blobs
    .map((b) => b.pathname)
    .sort()
    .reverse()
    .slice(BACKUPS_TO_KEEP);
  if (old.length > 0) await del(old);
}

export async function uploadPhoto(slug: string, file: File): Promise<string> {
  const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const blob = await put(`products/${slug}.${extension}`, file, {
    access: "public",
    addRandomSuffix: true,
    contentType: file.type,
  });
  return blob.url;
}

/** Removes an uploaded photo. Photos that ship with the site are left alone. */
export async function deletePhoto(url: string | undefined): Promise<void> {
  if (!url || !url.includes(".blob.vercel-storage.com/")) return;
  try {
    await del(url);
  } catch {
    // A leftover photo is harmless; do not fail the save because of it.
  }
}
