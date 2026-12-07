/**
 * Where the site's editable data is kept once it has been changed in the admin area.
 *
 * Vercel's servers cannot write to their own disk, so the shop items, the page
 * content and any uploaded photos live in Vercel Blob storage. Each save writes
 * a new file; the newest one is live and a few older ones are kept as backups.
 */
import { del, list, put } from "@vercel/blob";
import { cacheTag } from "next/cache";
import { defaultProducts, type Product } from "./catalogue";
import { withDefaults, type Content } from "./content";

export const CATALOGUE_TAG = "catalogue";
export const CONTENT_TAG = "content";
/** Optional folder to keep everything under, so a test copy of the site cannot touch the live data. */
const ROOT = process.env.STORAGE_PREFIX ?? "";
const CATALOGUE_PREFIX = `${ROOT}catalogue/`;
const CONTENT_PREFIX = `${ROOT}site-content/`;
const BACKUPS_TO_KEEP = 10;

export function storageConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

/** Reads the newest saved file under a folder, or null when nothing was saved yet. */
async function readNewest(prefix: string): Promise<unknown> {
  if (!storageConfigured()) return null;
  const { blobs } = await list({ prefix });
  if (blobs.length === 0) return null;
  const newest = blobs.reduce((a, b) => (a.pathname > b.pathname ? a : b));
  // Storage occasionally answers with a temporary error, so try a few times.
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(newest.url, { cache: "no-store" });
    if (response.ok) return response.json();
    if (attempt === 4) throw new Error(`Could not read ${prefix} (${response.status})`);
    await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
  }
}

async function writeNewest(prefix: string, value: unknown): Promise<void> {
  await put(`${prefix}${Date.now()}.json`, JSON.stringify(value, null, 2), {
    access: "public",
    addRandomSuffix: true,
    contentType: "application/json",
  });
  const { blobs } = await list({ prefix });
  const old = blobs
    .map((b) => b.pathname)
    .sort()
    .reverse()
    .slice(BACKUPS_TO_KEEP);
  if (old.length > 0) await del(old);
}

/* Shop items */

export async function readProducts(): Promise<Product[]> {
  return ((await readNewest(CATALOGUE_PREFIX)) as Product[] | null) ?? defaultProducts;
}

export async function writeProducts(products: Product[]): Promise<void> {
  await writeNewest(CATALOGUE_PREFIX, products);
}

/** The shop items as the public pages see them. Cached until the admin saves a change. */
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

/* Page content and business details */

export async function readContent(): Promise<Content> {
  return withDefaults(await readNewest(CONTENT_PREFIX));
}

export async function writeContent(content: Content): Promise<void> {
  await writeNewest(CONTENT_PREFIX, content);
}

/** The page content as the public pages see it. Cached until the admin saves a change. */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(CONTENT_TAG);
  return readContent();
}

/* Photos */

export async function uploadPhoto(name: string, file: File): Promise<string> {
  const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const blob = await put(`${ROOT}${name}.${extension}`, file, {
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
