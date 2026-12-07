import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { whatsappLink } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import { getContent } from "@/lib/store";
import "./globals.css";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });
const heading = Playfair_Display({ variable: "--font-heading", subsets: ["latin"], style: ["normal", "italic"] });

export async function generateMetadata(): Promise<Metadata> {
  const { business, seo } = await getContent();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.homeTitle, template: `%s | ${business.name}` },
    description: seo.description,
    alternates: { canonical: "/" },
    openGraph: { type: "website", siteName: business.name, locale: "en_US", url: siteUrl },
  };
}

export const viewport: Viewport = {
  themeColor: "#047dc4",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { business } = await getContent();
  const chat = whatsappLink(business.whatsappNumber);

  /** Tells Google this is a local shop, so the address and phone show in search. */
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: business.name,
    alternateName: business.alsoKnownAs,
    url: siteUrl,
    image: `${siteUrl}/images/logo.jpg`,
    telephone: `+${business.whatsappNumber}`,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      addressLocality: business.city,
      addressRegion: business.region,
      postalCode: business.postalCode,
      addressCountry: "US",
    },
    ...(business.facebook ? { sameAs: [business.facebook] } : {}),
  };

  return (
    <html lang="en" className={`${body.variable} ${heading.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header shortName={business.shortName} whatsappHref={chat} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer business={business} />
        <WhatsAppFloat href={chat} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
