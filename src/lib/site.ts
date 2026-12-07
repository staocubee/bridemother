/** Business details, in one place. Edit here and every page updates. */
export const site = {
  name: "Bride Mother Africa",
  shortName: "Bride Mother",
  alsoKnownAs: "Enny African Hair Braiding",
  url: "https://bridemother.africa",
  description:
    "African outfits, alterations, hair braiding and catering in Tampa, Florida. Visit the store or message us on WhatsApp for prices and appointments.",
  founder: "Alhaja Airat Apata Popoola",
  phoneDisplay: "+1 (813) 458-2809",
  phoneE164: "+18134582809",
  whatsappNumber: "18134582809",
  email: "info@bridemother.africa",
  address: {
    street: "9000 N 18th Street, Suite A2",
    city: "Tampa",
    region: "FL",
    postalCode: "33604",
    country: "US",
  },
  facebook: "https://web.facebook.com/BrideMother-Africa-Culinary-1447006802274621",
} as const;

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine)}`;

const DEFAULT_MESSAGE = "Hi Bride Mother! I'd like to ask about ";

/** A WhatsApp chat link with the message already typed in. */
export function whatsappLink(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
