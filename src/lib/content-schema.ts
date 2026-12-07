/**
 * Describes the editing forms in the admin area: which pieces of content each
 * form shows and how. The save action only accepts fields listed here.
 */

export type Field = {
  /** Where the value lives in the content, e.g. "home.hero.title". */
  path: string;
  label: string;
  type: "text" | "textarea" | "image";
  help?: string;
  optional?: boolean;
};

export type Section = {
  id: "business" | "home" | "pages";
  title: string;
  intro: string;
  groups: { title: string; fields: Field[] }[];
};

const t = (path: string, label: string, help?: string): Field => ({ path, label, type: "text", help });
const area = (path: string, label: string, help?: string): Field => ({ path, label, type: "textarea", help });
const img = (path: string, label: string): Field => ({ path, label, type: "image" });

const numbered = (count: number, make: (index: number, n: number) => Field[]): Field[] =>
  Array.from({ length: count }, (_, i) => make(i, i + 1)).flat();

export const sections: Section[] = [
  {
    id: "business",
    title: "Business details",
    intro: "Shown in the header, footer, contact page and on every WhatsApp button.",
    groups: [
      {
        title: "Name",
        fields: [
          t("business.name", "Business name"),
          t("business.shortName", "Short name", "Shown beside the logo."),
          t("business.alsoKnownAs", "Also known as"),
          t("business.founder", "Owner's name"),
          area("business.footerText", "Short description in the footer"),
        ],
      },
      {
        title: "Phone, WhatsApp and email",
        fields: [
          t("business.phoneDisplay", "Phone number as shown", "For example +1 (813) 458-2809."),
          t(
            "business.whatsappNumber",
            "Phone and WhatsApp number, digits only",
            "Country code first, with no spaces or symbols. For example 18134582809. Calls and WhatsApp chats go to this number.",
          ),
          t("business.email", "Email address"),
          { ...t("business.facebook", "Facebook page address", "Starts with https://"), optional: true },
        ],
      },
      {
        title: "Store address",
        fields: [
          t("business.street", "Street and suite"),
          t("business.city", "City"),
          t("business.region", "State"),
          t("business.postalCode", "ZIP code"),
        ],
      },
    ],
  },
  {
    id: "home",
    title: "Home page",
    intro: "The text and photos on the home page, from top to bottom.",
    groups: [
      {
        title: "Top of the page",
        fields: [
          t("home.hero.eyebrow", "Small line above the headline"),
          t("home.hero.title", "Headline"),
          t("home.hero.titleAccent", "Headline ending, shown in italics"),
          area("home.hero.text", "Text under the headline"),
          img("home.hero.image1", "Large photo"),
          img("home.hero.image2", "Small photo, top"),
          img("home.hero.image3", "Small photo, bottom"),
        ],
      },
      {
        title: "What we do",
        fields: [
          t("home.services.heading", "Heading"),
          area("home.services.text", "Introduction"),
          ...numbered(4, (i, n) => [
            t(`home.services.items.${i}.title`, `Service ${n} name`),
            area(`home.services.items.${i}.text`, `Service ${n} description`),
          ]),
        ],
      },
      {
        title: "Featured items",
        fields: [t("home.featured.heading", "Heading", "The items shown are the ones ticked “Show on the home page”.")],
      },
      {
        title: "Hair braiding",
        fields: [
          t("home.braiding.heading", "Heading"),
          area("home.braiding.text", "Text"),
          ...numbered(4, (i, n) => [img(`home.braiding.photos.${i}`, `Photo ${n}`)]),
        ],
      },
      {
        title: "Catering",
        fields: [
          t("home.catering.heading", "Heading"),
          area("home.catering.text", "Text"),
          img("home.catering.photo1", "Wide photo"),
          img("home.catering.photo2", "Narrow photo"),
        ],
      },
      {
        title: "About us",
        fields: [
          t("home.about.heading", "Heading"),
          t("home.about.headingAccent", "Heading ending, shown in italics"),
          area("home.about.text", "Text"),
          ...numbered(4, (i, n) => [
            t(`home.about.points.${i}.title`, `Point ${n} title`),
            t(`home.about.points.${i}.text`, `Point ${n} text`),
          ]),
          img("home.about.photo1", "Photo 1"),
          img("home.about.photo2", "Photo 2"),
        ],
      },
      {
        title: "Bottom of the page",
        fields: [
          t("home.visit.heading", "Heading"),
          t("home.visit.headingAccent", "Heading ending, shown in italics"),
          area("home.visit.text", "Text"),
        ],
      },
    ],
  },
  {
    id: "pages",
    title: "Other pages",
    intro: "The shop page, the contact page and the text search engines show.",
    groups: [
      { title: "Shop page", fields: [t("shop.heading", "Heading"), area("shop.intro", "Introduction")] },
      {
        title: "Contact page",
        fields: [t("contact.heading", "Heading"), area("contact.intro", "Introduction"), img("contact.photo", "Photo")],
      },
      {
        title: "Search engines",
        fields: [
          t("seo.homeTitle", "Title of the home page", "Shown as the blue link in Google results and on the browser tab."),
          area("seo.description", "Description", "The short text under the link in Google results."),
        ],
      },
    ],
  },
];

export function getSection(id: string): Section | undefined {
  return sections.find((s) => s.id === id);
}

export function getAt(source: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((value, key) => (value as Record<string, unknown> | undefined)?.[key], source);
}

export function setAt(target: unknown, path: string, value: unknown): void {
  const keys = path.split(".");
  const last = keys.pop()!;
  const parent = keys.reduce<unknown>((current, key) => (current as Record<string, unknown>)[key], target);
  (parent as Record<string, unknown>)[last] = value;
}
