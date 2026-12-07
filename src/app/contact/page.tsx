import type { Metadata } from "next";
import Image from "next/image";
import { QuoteForm } from "@/components/QuoteForm";
import { addressLine, mapsUrl, phoneHref, whatsappLink } from "@/lib/content";
import { getContent } from "@/lib/store";

export async function generateMetadata(): Promise<Metadata> {
  const { business } = await getContent();
  return {
    title: "Contact and quotes",
    description: `Get a quote for an outfit, alteration, hair braiding or catering. Visit ${business.name} at ${addressLine(business)} or message us on WhatsApp.`,
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage() {
  const { business, contact } = await getContent();
  return (
    <div className="container-page py-14">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-3 font-display text-4xl leading-tight font-semibold sm:text-5xl">{contact.heading}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{contact.intro}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
          <QuoteForm whatsappNumber={business.whatsappNumber} />
        </div>

        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-sand">
            <Image
              src={contact.photo.src}
              alt={contact.photo.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="eyebrow">Store</dt>
              <dd className="mt-2">
                <address className="not-italic">{addressLine(business)}</address>
                <a
                  href={mapsUrl(business)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm font-semibold text-brand-deep underline-offset-4 hover:underline"
                >
                  Get directions →
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Phone and WhatsApp</dt>
              <dd className="mt-2">
                <a href={phoneHref(business)} className="underline-offset-4 hover:underline">
                  {business.phoneDisplay}
                </a>
                <br />
                <a
                  href={whatsappLink(business.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm font-semibold text-brand-deep underline-offset-4 hover:underline"
                >
                  Open a WhatsApp chat →
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Email</dt>
              <dd className="mt-2">
                <a href={`mailto:${business.email}`} className="underline-offset-4 hover:underline">
                  {business.email}
                </a>
              </dd>
            </div>
            {business.facebook && (
              <div>
                <dt className="eyebrow">Facebook</dt>
                <dd className="mt-2">
                  <a href={business.facebook} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {business.name} on Facebook
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}
