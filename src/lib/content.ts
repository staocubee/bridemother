/**
 * Everything on the site that can be edited in the admin area, apart from the
 * shop items: business details, page text, photos and shop categories.
 *
 * `defaultContent` is the starting point. Once something is saved in the admin
 * area the saved copy is used instead, with any field it lacks filled in from
 * these defaults.
 */

export type Img = { src: string; alt: string };
export type Category = { id: string; label: string };
type TitleText = { title: string; text: string };

export type Content = {
  business: {
    name: string;
    shortName: string;
    alsoKnownAs: string;
    founder: string;
    footerText: string;
    phoneDisplay: string;
    whatsappNumber: string;
    email: string;
    street: string;
    city: string;
    region: string;
    postalCode: string;
    facebook: string;
  };
  seo: { homeTitle: string; description: string };
  home: {
    hero: { eyebrow: string; title: string; titleAccent: string; text: string; image1: Img; image2: Img; image3: Img };
    services: { heading: string; text: string; items: TitleText[] };
    featured: { heading: string };
    braiding: { heading: string; text: string; photos: Img[] };
    catering: { heading: string; text: string; photo1: Img; photo2: Img };
    about: { heading: string; headingAccent: string; text: string; points: TitleText[]; photo1: Img; photo2: Img };
    visit: { heading: string; headingAccent: string; text: string };
  };
  shop: { heading: string; intro: string };
  contact: { heading: string; intro: string; photo: Img };
  categories: Category[];
};

export const defaultContent: Content = {
  business: {
    name: "Bride Mother Africa",
    shortName: "Bride Mother",
    alsoKnownAs: "Enny African Hair Braiding",
    founder: "Alhaja Airat Apata Popoola",
    footerText: "African outfits, alterations, hair braiding and catering, all under one roof in Tampa, Florida.",
    phoneDisplay: "+1 (813) 458-2809",
    whatsappNumber: "18134582809",
    email: "info@bridemother.africa",
    street: "9000 N 18th Street, Suite A2",
    city: "Tampa",
    region: "FL",
    postalCode: "33604",
    facebook: "https://web.facebook.com/BrideMother-Africa-Culinary-1447006802274621",
  },
  seo: {
    homeTitle: "Bride Mother Africa | African outfits, alterations & hair braiding in Tampa",
    description:
      "African outfits, alterations, hair braiding and catering in Tampa, Florida. Visit the store or message us on WhatsApp for prices and appointments.",
  },
  home: {
    hero: {
      eyebrow: "Enny African Hair Braiding · Tampa, Florida",
      title: "African outfits, alterations and hair braiding",
      titleAccent: "at their best.",
      text: "Your number one one-stop shop. Let us give you a taste of elegance, with a new outfit, a perfect fit, or fresh braids.",
      image1: {
        src: "/images/founder/coral-gele.jpg",
        alt: "Alhaja Airat Apata Popoola in a white lace blouse, coral wrapper and coral gele",
      },
      image2: {
        src: "/images/shop/yellow-turquoise-lace-gown.jpg",
        alt: "Yellow and turquoise lace gown on display in the store",
      },
      image3: { src: "/images/shop/royal-blue-gele-lace-set.jpg", alt: "Royal blue gele head tie with matching lace" },
    },
    services: {
      heading: "A few things we are great at",
      text: "We are your go-to for African outfit selection, alterations, hair styling and catering. We are good at what we do, and a trial will convince you.",
      items: [
        {
          title: "African outfits",
          text: "Explore a wide range of African outfits until you find the one that suits you. Good quality at a price you cannot resist.",
        },
        {
          title: "Alterations",
          text: "Alteration brings the best out of your material and design. Making it fit without regret is our goal.",
        },
        {
          title: "Hair braiding",
          text: "Thinking of getting braided up and need ideas, or have a style in mind? We have you covered with black and coloured braided styles.",
        },
        {
          title: "Catering",
          text: "From pricing to presentation, packaging, delivery and taste. For your party or gathering, we have your “Item 7” covered.",
        },
      ],
    },
    featured: { heading: "Pieces in our collection" },
    braiding: {
      heading: "Braids done to taste and elegance",
      text: "No matter where the hairstyle comes from, we braid it to your taste. Bring a picture of the style you want, or let us suggest one that complements you.",
      photos: [
        { src: "/images/services/braids-twists.jpg", alt: "Long two-tone twists, seen from the side" },
        { src: "/images/services/braids-box.jpg", alt: "Shoulder-length box braids, seen from behind" },
        { src: "/images/services/braids-curled-ends.jpg", alt: "Braids finished with curled ends" },
        { src: "/images/services/braids-long-twists.jpg", alt: "Waist-length twists" },
      ],
    },
    catering: {
      heading: "Food for your party, done properly",
      text: "From pricing to presentation, packaging, delivery and taste, our catering service is top-notch. For mini parties and gatherings, we have your “Item 7” covered.",
      photo1: {
        src: "/images/services/catering-party-setup.jpg",
        alt: "A party room set with white and royal blue tables, chair covers and gold balloons",
      },
      photo2: { src: "/images/services/catering-jollof.jpg", alt: "A large pot of jollof rice" },
    },
    about: {
      heading: "The secret of our success is",
      headingAccent: "simple.",
      text: "Tenacity, and customers who leave satisfied. Bride Mother Africa is led by Alhaja Airat Apata Popoola, and from our store assistants to our alteration experts, hair experts and catering staff, we provide professional service with a professional touch.",
      points: [
        { title: "Outfits", text: "Elegant on the rack, and elegant on our clients." },
        { title: "Alterations", text: "We bring out the best in your cloth." },
        { title: "Hair braiding", text: "Styles that complement your beauty and appearance." },
        { title: "Catering", text: "Good food for your parties and gatherings." },
      ],
      photo1: {
        src: "/images/founder/in-store-white.jpg",
        alt: "Alhaja Airat Apata Popoola in the store, wearing a white lace gown",
      },
      photo2: {
        src: "/images/founder/seaside.jpg",
        alt: "Alhaja Airat Apata Popoola by the sea, wearing a champagne lace outfit and a burgundy gele",
      },
    },
    visit: {
      heading: "Say hi.",
      headingAccent: "It only takes a minute.",
      text: "Message us for prices, sizes and appointments, or come and see everything in person at the store.",
    },
  },
  shop: {
    heading: "The collection",
    intro: "A look at what is in the store. Stock changes often, so open a piece and message us on WhatsApp for the price, sizes and what is available today.",
  },
  contact: {
    heading: "Get a quote",
    intro: "Tell us what you need and we will reply with availability and rates as soon as possible.",
    photo: { src: "/images/services/store-display.jpg", alt: "Fabrics, gowns and head ties on display inside the store" },
  },
  categories: [
    { id: "women", label: "Women" },
    { id: "men", label: "Men" },
    { id: "headwraps", label: "Head wraps & scarves" },
    { id: "fabrics", label: "Fabrics" },
  ],
};

function merge(base: unknown, saved: unknown): unknown {
  if (Array.isArray(base)) return Array.isArray(saved) ? saved : base;
  if (base !== null && typeof base === "object") {
    const savedObject = saved !== null && typeof saved === "object" && !Array.isArray(saved) ? (saved as Record<string, unknown>) : {};
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(base)) result[key] = merge(value, savedObject[key]);
    return result;
  }
  return typeof saved === typeof base ? saved : base;
}

/** Fills any field missing from a saved copy with the default. */
export function withDefaults(saved: unknown): Content {
  return merge(defaultContent, saved) as Content;
}

type Business = Content["business"];

export function addressLine(b: Business): string {
  return `${b.street}, ${b.city}, ${b.region} ${b.postalCode}`;
}

export function mapsUrl(b: Business): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine(b))}`;
}

export function phoneHref(b: Business): string {
  return `tel:+${b.whatsappNumber}`;
}

const DEFAULT_MESSAGE = "Hi! I'd like to ask about ";

/** A WhatsApp chat link with the message already typed in. */
export function whatsappLink(number: string, message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function categoryLabel(categories: Category[], id: string): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}
