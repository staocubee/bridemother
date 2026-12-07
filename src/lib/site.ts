/**
 * The few things that are fixed in code. Business details, page text and
 * photos are edited in the admin area (see content.ts for their defaults).
 */
export const siteUrl = "https://bridemother.africa";

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
