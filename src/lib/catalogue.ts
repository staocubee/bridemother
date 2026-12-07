/**
 * The shop catalogue: types, helpers and the starting list of items.
 *
 * Items are managed in the admin area (/admin). The list below is only the
 * starting point, used until the first change is saved there.
 */

export const categories = [
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "headwraps", label: "Head wraps & scarves" },
  { id: "fabrics", label: "Fabrics" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  /** Short reference customers can quote on WhatsApp. */
  ref: string;
  slug: string;
  name: string;
  category: CategoryId;
  description: string;
  /** Photo size in pixels, so the page can reserve the right space. */
  width: number;
  height: number;
  price?: number;
  featured?: boolean;
  /** Full address of an uploaded photo. Items without one use /images/shop/<slug>.jpg. */
  image?: string;
};

export const defaultProducts: Product[] = [
  {
    ref: "BM-101",
    slug: "yellow-turquoise-lace-gown",
    name: "Yellow and turquoise lace gown",
    category: "women",
    description: "A full-length yellow lace gown with a turquoise panel down the front and wide flared sleeves.",
    width: 768,
    height: 1024,
    featured: true,
  },
  {
    ref: "BM-102",
    slug: "purple-lace-skirt-set",
    name: "Purple lace skirt and blouse set",
    category: "women",
    description: "A fitted purple lace blouse with a matching tiered skirt, trimmed in pink.",
    width: 768,
    height: 1024,
    featured: true,
  },
  {
    ref: "BM-103",
    slug: "coral-lace-blouse-wrapper",
    name: "Coral lace blouse and wrapper",
    category: "women",
    description: "A coral cut-work lace blouse and wrapper, shown with a matching head tie.",
    width: 714,
    height: 1024,
  },
  {
    ref: "BM-104",
    slug: "royal-blue-lace-set-fuchsia-shawl",
    name: "Royal blue lace set with fuchsia shawl",
    category: "women",
    description: "A royal blue lace skirt and blouse with stone detailing, paired with a fuchsia shawl and head tie.",
    width: 768,
    height: 1024,
    featured: true,
  },
  {
    ref: "BM-105",
    slug: "black-lime-boubou",
    name: "Black and lime boubou",
    category: "women",
    description: "A flowing black boubou with lime green embroidery and wide butterfly sleeves.",
    width: 683,
    height: 1024,
    featured: true,
  },
  {
    ref: "BM-106",
    slug: "slate-blue-embroidered-kaftan",
    name: "Slate blue embroidered kaftan",
    category: "women",
    description: "A long slate blue kaftan with gold embroidery along the neckline, front and hem.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-107",
    slug: "navy-embellished-abaya",
    name: "Navy embellished abaya",
    category: "women",
    description: "A full-length navy abaya with a line of stone detailing down the front.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-108",
    slug: "purple-striped-kaftan",
    name: "Purple striped kaftan",
    category: "women",
    description: "A long kaftan in purple and gold stripes with a patterned hem.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-109",
    slug: "blue-floral-panel-gown",
    name: "Blue floral panel gown",
    category: "women",
    description: "A royal blue gown with floral print panels down the front and matching sleeve bands.",
    width: 720,
    height: 960,
  },
  {
    ref: "BM-110",
    slug: "orange-print-long-gown",
    name: "Orange print long gown",
    category: "women",
    description: "A loose, full-length gown in an orange and green wax print.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-111",
    slug: "striped-ruffle-maxi-dress",
    name: "Striped ruffle maxi dress",
    category: "women",
    description: "A green and yellow striped maxi dress with a wide ruffle at the neckline.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-112",
    slug: "kente-print-flare-dress",
    name: "Kente-print flare dress",
    category: "women",
    description: "A knee-length dress in a kente-style print with flared sleeves and a ruffled hem.",
    width: 768,
    height: 1024,
    featured: true,
  },
  {
    ref: "BM-113",
    slug: "orange-print-ruched-dress",
    name: "Orange print ruched dress",
    category: "women",
    description: "An orange wax-print dress with flared sleeves and a ruched, gathered skirt.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-114",
    slug: "teal-print-dress",
    name: "Teal print dress",
    category: "women",
    description: "A teal and orange print dress with a collar, wide sleeves and an uneven hem.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-115",
    slug: "lime-green-print-dress",
    name: "Lime green print dress",
    category: "women",
    description: "A bright lime green print dress with elbow-length flared sleeves.",
    width: 720,
    height: 960,
  },
  {
    ref: "BM-116",
    slug: "blue-yellow-print-dress",
    name: "Blue and yellow print dress",
    category: "women",
    description: "A fitted dress in a blue, yellow and turquoise floral print with a royal blue yoke.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-117",
    slug: "blue-print-flare-sleeve-dress",
    name: "Blue print flare-sleeve dress",
    category: "women",
    description: "A knee-length blue and grey print dress with flared sleeves.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-118",
    slug: "tie-dye-kaftans",
    name: "Tie-dye kaftans",
    category: "women",
    description: "Long hand-dyed kaftans in three colourways: navy and orange, yellow and black, and navy and aqua.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-119",
    slug: "beaded-kaftans",
    name: "Beaded kaftans",
    category: "women",
    description: "Kaftans with beaded and embroidered necklines, in teal, red, green and black.",
    width: 608,
    height: 620,
  },
  {
    ref: "BM-201",
    slug: "blue-tie-dye-agbada-set",
    name: "Blue tie-dye agbada set",
    category: "men",
    description: "A men's agbada set in a blue and brown tie-dye with embroidery at the chest.",
    width: 768,
    height: 1024,
    featured: true,
  },
  {
    ref: "BM-202",
    slug: "patterned-mens-agbada-set",
    name: "Patterned agbada set",
    category: "men",
    description: "A men's agbada set in a navy and red geometric pattern with matching trousers.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-203",
    slug: "mustard-mens-kaftan-set",
    name: "Mustard kaftan set with cap",
    category: "men",
    description: "A mustard men's kaftan and trousers with tonal embroidery, shown with a matching cap.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-204",
    slug: "yellow-mens-set-lace-gown",
    name: "Yellow his-and-hers set",
    category: "men",
    description: "A yellow men's embroidered top and trousers, shown beside a matching yellow lace gown.",
    width: 720,
    height: 960,
  },
  {
    ref: "BM-205",
    slug: "printed-dashiki-tops",
    name: "Printed dashiki tops",
    category: "men",
    description: "Short-sleeved dashiki tops with bold printed designs, in three styles.",
    width: 1024,
    height: 678,
  },
  {
    ref: "BM-206",
    slug: "woven-kufi-cap",
    name: "Woven kufi cap",
    category: "men",
    description: "A woven kufi cap in green, black and cream.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-301",
    slug: "royal-blue-gele-lace-set",
    name: "Royal blue gele and lace",
    category: "headwraps",
    description: "A royal blue gele head tie with matching stoned lace fabric.",
    width: 768,
    height: 1024,
    featured: true,
  },
  {
    ref: "BM-302",
    slug: "teal-gele-lace-set",
    name: "Teal gele and lace",
    category: "headwraps",
    description: "A teal gele head tie with matching stoned lace fabric.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-303",
    slug: "red-gele-lace-set",
    name: "Red gele and lace",
    category: "headwraps",
    description: "A deep red gele head tie with matching cut-work lace fabric.",
    width: 768,
    height: 1024,
    featured: true,
  },
  {
    ref: "BM-304",
    slug: "purple-embroidered-scarf",
    name: "Purple embroidered scarf",
    category: "headwraps",
    description: "A sheer purple scarf with floral embroidery and a scalloped edge.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-305",
    slug: "black-silver-embroidered-scarf",
    name: "Black and silver embroidered scarf",
    category: "headwraps",
    description: "A black scarf with silver embroidery and stone detailing along the edge.",
    width: 768,
    height: 1024,
  },
  {
    ref: "BM-401",
    slug: "lace-and-print-fabrics",
    name: "Lace and print fabrics",
    category: "fabrics",
    description: "Lace and printed fabrics by the piece, in a wide range of colours. Ask us what is in stock.",
    width: 960,
    height: 720,
  },
];

export function productImage(product: Product): string {
  return product.image ?? `/images/shop/${product.slug}.jpg`;
}

export function isCategoryId(value: string): value is CategoryId {
  return categories.some((c) => c.id === value);
}

export function categoryLabel(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function formatPrice(product: Product): string {
  return product.price === undefined ? "Price on request" : `$${product.price.toLocaleString("en-US")}`;
}

export function enquiryMessage(product: Product): string {
  return `Hi Bride Mother! I'm interested in the ${product.name} (ref ${product.ref}). Could you tell me the price and the sizes available?`;
}
