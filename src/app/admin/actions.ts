"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, isAdmin, passwordMatches, startSession } from "@/lib/auth";
import { isCategoryId, type CategoryId, type Product } from "@/lib/catalogue";
import { CATALOGUE_TAG, deletePhoto, readProducts, storageConfigured, uploadPhoto, writeProducts } from "@/lib/store";

export type ActionResult = { error: string } | undefined;

const MAX_PHOTO_BYTES = 4 * 1024 * 1024;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const REF_START: Record<CategoryId, number> = { women: 100, men: 200, headwraps: 300, fabrics: 400 };

export async function login(_previous: ActionResult, formData: FormData): Promise<ActionResult> {
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) {
    // Slow down anyone guessing passwords.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { error: "That password is not correct." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await endSession();
  redirect("/admin/login");
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function nextRef(products: Product[], category: CategoryId): string {
  const start = REF_START[category];
  const used = products
    .map((p) => Number(p.ref.replace("BM-", "")))
    .filter((n) => n > start && n < start + 100);
  return `BM-${Math.max(start, ...used) + 1}`;
}

/** Adds a new item, or updates the one named by the hidden "slug" field. */
export async function saveProduct(formData: FormData): Promise<ActionResult> {
  if (!(await isAdmin())) return { error: "Your session has ended. Please log in again." };
  if (!storageConfigured()) return { error: "Storage is not set up yet, so changes cannot be saved." };

  const existingSlug = String(formData.get("slug") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  const description = String(formData.get("description") ?? "").trim();
  const priceText = String(formData.get("price") ?? "").trim();
  const featured = formData.get("featured") === "on";
  const photo = formData.get("photo");
  const width = Number(formData.get("width"));
  const height = Number(formData.get("height"));

  if (!name || name.length > 120) return { error: "Enter a name of up to 120 characters." };
  if (!isCategoryId(category)) return { error: "Choose a category." };
  if (!description || description.length > 1000) return { error: "Enter a description of up to 1,000 characters." };
  let price: number | undefined;
  if (priceText !== "") {
    price = Number(priceText);
    if (!Number.isFinite(price) || price < 0 || price > 1_000_000) return { error: "Enter the price as a number, such as 120." };
  }

  const hasPhoto = photo instanceof File && photo.size > 0;
  if (hasPhoto) {
    if (!PHOTO_TYPES.includes(photo.type)) return { error: "The photo must be a JPG, PNG or WebP image." };
    if (photo.size > MAX_PHOTO_BYTES) return { error: "The photo is too large. Use one under 4 MB." };
    if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
      return { error: "The photo could not be read. Try a different one." };
    }
  }

  const products = await readProducts();

  if (existingSlug) {
    const index = products.findIndex((p) => p.slug === existingSlug);
    if (index === -1) return { error: "That item no longer exists." };
    const current = products[index];
    const updated: Product = { ...current, name, category, description, price, featured };
    if (current.category !== category) updated.ref = nextRef(products, category);
    if (hasPhoto) {
      updated.image = await uploadPhoto(current.slug, photo);
      updated.width = width;
      updated.height = height;
    }
    products[index] = updated;
    await writeProducts(products);
    if (hasPhoto) await deletePhoto(current.image);
  } else {
    if (!hasPhoto) return { error: "Add a photo of the item." };
    const base = slugify(name) || "item";
    let slug = base;
    for (let n = 2; products.some((p) => p.slug === slug); n++) slug = `${base}-${n}`;
    const image = await uploadPhoto(slug, photo);
    products.unshift({ ref: nextRef(products, category), slug, name, category, description, width, height, price, featured, image });
    await writeProducts(products);
  }

  updateTag(CATALOGUE_TAG);
  redirect("/admin?saved=1");
}

export async function deleteProduct(formData: FormData): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
  if (!storageConfigured()) return;
  const slug = String(formData.get("slug") ?? "");
  const products = await readProducts();
  const target = products.find((p) => p.slug === slug);
  if (!target) return;
  await writeProducts(products.filter((p) => p.slug !== slug));
  await deletePhoto(target.image);
  updateTag(CATALOGUE_TAG);
  redirect("/admin?deleted=1");
}
