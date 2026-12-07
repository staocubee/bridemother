/**
 * Admin sign-in. One password (ADMIN_PASSWORD) and a signed cookie that lasts
 * a week. SESSION_SECRET signs the cookie so it cannot be forged.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

const COOKIE = "bm_admin";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

/** The current time. Read this way so page pre-building does not treat it as page content. */
function now(): number {
  return performance.timeOrigin + performance.now();
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET);
}

function sign(value: string): string {
  return createHmac("sha256", process.env.SESSION_SECRET ?? "").update(value).digest("hex");
}

function sameString(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function passwordMatches(input: string): boolean {
  return adminConfigured() && sameString(input, process.env.ADMIN_PASSWORD ?? "");
}

export async function startSession(): Promise<void> {
  const expires = String(Date.now() + MAX_AGE_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function endSession(): Promise<void> {
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
}

export async function isAdmin(): Promise<boolean> {
  // Read the cookie first: it marks the page as per-visitor, so the answer is
  // never worked out once at build time and reused for everybody.
  const value = (await cookies()).get(COOKIE)?.value;
  // Everything after an admin check is live data, never part of a pre-built page.
  await connection();
  if (!adminConfigured() || !value) return false;
  const [expires, signature] = value.split(".");
  if (!expires || !signature) return false;
  if (!sameString(signature, sign(expires))) return false;
  return Number(expires) > now();
}
