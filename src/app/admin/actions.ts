"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, isAdmin, passwordMatches, startSession } from "@/lib/auth";
import { type Product } from "@/lib/catalogue";
import { type Img } from "@/lib/content";
import { getAt, getSection, setAt } from "@/lib/content-schema";
import {
  CATALOGUE_TAG,
  CONTENT_TAG,
  deletePhoto,
  readContent,
  readProducts,
  storageConfigured,
  uploadPhoto,
  writeContent,
  writeProducts,
} from "@/lib/store";

export type ActionResult = { error: string } | undefined;

const MAX_PHOTO_BYTES = 4 * 1024 * 1024;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const SESSION_ENDED = "Your session has ended. Please log in again.";
const NO_STORAGE = "Storage is not set up yet, so changes cannot be saved.";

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

function nextRef(products: Product[]): string {
  const used = products.map((p) => Number(p.ref.replace("BM-", ""))).filter(Number.isFinite);
  return `BM-${Math.max(500, ...used) + 1}`;
}

function photoProblem(photo: File): string | null {
  if (!PHOTO_TYPES.includes(photo.type)) return "Photos must be JPG, PNG or WebP images.";
  if (photo.size > MAX_PHOTO_BYTES) return "A photo is too large. Use one under 4 MB.";
  return null;
}

/** Makes every public page pick up the change straight away. */
function refreshSite(tag: string): void {
  updateTag(tag);
}

/* Shop items */

/** Adds a new item, or updates the one named by the hidden "slug" field. */
export async function saveProduct(formData: FormData): Promise<ActionResult> {
  if (!(await isAdmin())) return { error: SESSION_ENDED };
  if (!storageConfigured()) return { error: NO_STORAGE };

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
  const { categories } = await readContent();
  if (!categories.some((c) => c.id === category)) return { error: "Choose a category." };
  if (!description || description.length > 1000) return { error: "Enter a description of up to 1,000 characters." };
  let price: number | undefined;
  if (priceText !== "") {
    price = Number(priceText);
    if (!Number.isFinite(price) || price < 0 || price > 1_000_000) return { error: "Enter the price as a number, such as 120." };
  }

  const hasPhoto = photo instanceof File && photo.size > 0;
  if (hasPhoto) {
    const problem = photoProblem(photo);
    if (problem) return { error: problem };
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
    if (hasPhoto) {
      updated.image = await uploadPhoto(`products/${current.slug}`, photo);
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
    const image = await uploadPhoto(`products/${slug}`, photo);
    products.unshift({ ref: nextRef(products), slug, name, category, description, width, height, price, featured, image });
    await writeProducts(products);
  }

  refreshSite(CATALOGUE_TAG);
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
  refreshSite(CATALOGUE_TAG);
  redirect("/admin?deleted=1");
}

/* Page content and business details */

/**
 * Saves one admin form (a "section" from content-schema.ts). Text arrives as
 * "f:<path>", a photo's description as "alt:<path>" and a replacement photo as
 * "img:<path>". Fields not listed in the section are ignored.
 */
export async function saveContent(sectionId: string, formData: FormData): Promise<ActionResult> {
  if (!(await isAdmin())) return { error: SESSION_ENDED };
  if (!storageConfigured()) return { error: NO_STORAGE };
  const section = getSection(sectionId);
  if (!section) return { error: "Unknown form." };

  const content = await readContent();
  const uploads: { path: string; file: File; alt: string }[] = [];

  for (const field of section.groups.flatMap((g) => g.fields)) {
    if (field.type === "image") {
      const alt = String(formData.get(`alt:${field.path}`) ?? "").trim();
      if (!alt || alt.length > 200) return { error: `“${field.label}”: describe the photo in up to 200 characters.` };
      const file = formData.get(`img:${field.path}`);
      const current = getAt(content, field.path) as Img;
      if (file instanceof File && file.size > 0) {
        const problem = photoProblem(file);
        if (problem) return { error: problem };
        uploads.push({ path: field.path, file, alt });
      } else {
        setAt(content, field.path, { ...current, alt });
      }
      continue;
    }
    const value = String(formData.get(`f:${field.path}`) ?? "").trim();
    const limit = field.type === "textarea" ? 1500 : 200;
    if (!value && !field.optional) return { error: `“${field.label}” cannot be empty.` };
    if (value.length > limit) return { error: `“${field.label}” is too long. Keep it under ${limit.toLocaleString("en-US")} characters.` };
    setAt(content, field.path, value);
  }

  if (section.id === "business") {
    const b = content.business;
    if (!/^\d{8,15}$/.test(b.whatsappNumber)) {
      return { error: "The phone and WhatsApp number must be 8 to 15 digits with the country code, and nothing else." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) return { error: "Enter a valid email address." };
    if (b.facebook && !b.facebook.startsWith("https://")) return { error: "The Facebook address must start with https://" };
  }

  const replaced: string[] = [];
  for (const upload of uploads) {
    const previous = getAt(content, upload.path) as Img;
    const src = await uploadPhoto(`media/${upload.path.replaceAll(".", "-")}`, upload.file);
    setAt(content, upload.path, { src, alt: upload.alt });
    replaced.push(previous.src);
  }

  await writeContent(content);
  for (const src of replaced) await deletePhoto(src);

  refreshSite(CONTENT_TAG);
  redirect(`/admin/content/${section.id}?saved=1`);
}

/* Shop categories */

export async function addCategory(_previous: ActionResult, formData: FormData): Promise<ActionResult> {
  if (!(await isAdmin())) return { error: SESSION_ENDED };
  if (!storageConfigured()) return { error: NO_STORAGE };
  const label = String(formData.get("label") ?? "").trim();
  if (!label || label.length > 40) return { error: "Enter a name of up to 40 characters." };
  const content = await readContent();
  if (content.categories.some((c) => c.label.toLowerCase() === label.toLowerCase())) {
    return { error: "There is already a category with that name." };
  }
  const base = slugify(label) || "category";
  let id = base;
  for (let n = 2; content.categories.some((c) => c.id === id); n++) id = `${base}-${n}`;
  content.categories.push({ id, label });
  await writeContent(content);
  refreshSite(CONTENT_TAG);
  redirect("/admin/categories?saved=1");
}

export async function renameCategory(_previous: ActionResult, formData: FormData): Promise<ActionResult> {
  if (!(await isAdmin())) return { error: SESSION_ENDED };
  if (!storageConfigured()) return { error: NO_STORAGE };
  const id = String(formData.get("id") ?? "");
  const label = String(formData.get("label") ?? "").trim();
  if (!label || label.length > 40) return { error: "Enter a name of up to 40 characters." };
  const content = await readContent();
  const category = content.categories.find((c) => c.id === id);
  if (!category) return { error: "That category no longer exists." };
  category.label = label;
  await writeContent(content);
  refreshSite(CONTENT_TAG);
  redirect("/admin/categories?saved=1");
}

export async function deleteCategory(_previous: ActionResult, formData: FormData): Promise<ActionResult> {
  if (!(await isAdmin())) return { error: SESSION_ENDED };
  if (!storageConfigured()) return { error: NO_STORAGE };
  const id = String(formData.get("id") ?? "");
  const content = await readContent();
  const inUse = (await readProducts()).filter((p) => p.category === id).length;
  if (inUse > 0) return { error: `Move or delete the ${inUse} item${inUse === 1 ? "" : "s"} in this category first.` };
  if (content.categories.length <= 1) return { error: "Keep at least one category." };
  content.categories = content.categories.filter((c) => c.id !== id);
  await writeContent(content);
  refreshSite(CONTENT_TAG);
  redirect("/admin/categories?deleted=1");
}
