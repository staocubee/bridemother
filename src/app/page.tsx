import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { addressLine, categoryLabel, mapsUrl, phoneHref, whatsappLink, type Img } from "@/lib/content";
import { getContent, getProducts } from "@/lib/store";

function Photo({ image, sizes, priority }: { image: Img; sizes: string; priority?: boolean }) {
  return <Image src={image.src} alt={image.alt} fill priority={priority} sizes={sizes} className="object-cover" />;
}

export default async function HomePage() {
  const [products, content] = await Promise.all([getProducts(), getContent()]);
  const { business, home, categories } = content;
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const chat = (message?: string) => whatsappLink(business.whatsappNumber, message);

  /** Where each of the four service cards leads. The text is edited in the admin area. */
  const serviceLinks = [
    { href: "/shop", label: "Browse the shop" },
    { href: chat("Hi! I'd like to ask about an alteration."), label: "Ask about a fitting" },
    { href: "#braiding", label: "See our braids" },
    { href: "#catering", label: "See our catering" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream">{home.hero.eyebrow}</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] font-semibold text-balance sm:text-5xl lg:text-6xl">
              {home.hero.title} <em className="text-cream">{home.hero.titleAccent}</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{home.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-cream">
                Shop the collection
              </Link>
              <a
                href={chat()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/30 text-white hover:bg-white hover:text-ink"
              >
                <WhatsAppIcon />
                Message us
              </a>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-3 sm:gap-4">
            <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-3xl">
              <Photo image={home.hero.image1} priority sizes="(min-width: 1024px) 30vw, 60vw" />
            </div>
            <div className="col-span-2 flex flex-col gap-3 sm:gap-4">
              <div className="relative flex-1 overflow-hidden rounded-3xl">
                <Photo image={home.hero.image2} priority sizes="(min-width: 1024px) 20vw, 40vw" />
              </div>
              <div className="relative flex-1 overflow-hidden rounded-3xl">
                <Photo image={home.hero.image3} priority sizes="(min-width: 1024px) 20vw, 40vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container-page py-20">
        <p className="eyebrow">What we do</p>
        <h2 className="heading mt-3 max-w-2xl">{home.services.heading}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{home.services.text}</p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {home.services.items.slice(0, serviceLinks.length).map((service, index) => {
            const link = serviceLinks[index];
            return (
              <li key={index} className="flex flex-col rounded-2xl border border-line bg-white p-6">
                <span className="font-display text-sm font-semibold text-brand-deep">0{index + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{service.text}</p>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-5 text-sm font-semibold text-brand-deep underline-offset-4 hover:underline"
                >
                  {link.label} →
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Featured pieces */}
      {featured.length > 0 && (
        <section className="bg-sand py-20">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">From the store</p>
                <h2 className="heading mt-3">{home.featured.heading}</h2>
              </div>
              <Link href="/shop" className="btn btn-outline">
                View all {products.length} pieces
              </Link>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {featured.map((product) => (
                <li key={product.slug}>
                  <ProductCard product={product} category={categoryLabel(categories, product.category)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Hair braiding */}
      <section id="braiding" className="container-page py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
          <div>
            <p className="eyebrow">{business.alsoKnownAs}</p>
            <h2 className="heading mt-3">{home.braiding.heading}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{home.braiding.text}</p>
            <a
              href={chat("Hi! I'd like to book a hair braiding appointment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-7"
            >
              <WhatsAppIcon />
              Book a braiding appointment
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {home.braiding.photos.map((photo, index) => (
              <li key={index} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
                <Photo image={photo} sizes="(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Catering */}
      <section id="catering" className="bg-brand-deep text-white">
        <div className="container-page grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-2xl">
              <Photo image={home.catering.photo1} sizes="(min-width: 1024px) 33vw, 66vw" />
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <Photo image={home.catering.photo2} sizes="(min-width: 1024px) 17vw, 33vw" />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">Catering</p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
              {home.catering.heading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{home.catering.text}</p>
            <a
              href={chat("Hi! I'd like a catering quote for an event.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cream mt-7"
            >
              Get a catering quote
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">About us</p>
            <h2 className="heading mt-3">
              {home.about.heading} <em>{home.about.headingAccent}</em>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{home.about.text}</p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              {home.about.points.map((point, index) => (
                <div key={index}>
                  <dt className="font-display text-lg font-semibold">{point.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{point.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-sand">
              <Photo image={home.about.photo1} sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl bg-sand">
              <Photo image={home.about.photo2} sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="container-page pb-20">
        <div className="grid gap-8 rounded-3xl bg-ink p-8 text-white sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
              {home.visit.heading} <span className="font-normal text-cream italic">{home.visit.headingAccent}</span>
            </h2>
            <p className="mt-4 max-w-xl text-white/80">{home.visit.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={chat()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
              <Link href="/contact" className="btn border border-white/30 text-white hover:bg-white hover:text-ink">
                Request a quote
              </Link>
            </div>
          </div>
          <address className="space-y-3 text-sm not-italic text-white/85">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">Find us</p>
            <p>
              <a href={mapsUrl(business)} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {addressLine(business)}
              </a>
            </p>
            <p>
              <a href={phoneHref(business)} className="underline-offset-4 hover:underline">
                {business.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${business.email}`} className="underline-offset-4 hover:underline">
                {business.email}
              </a>
            </p>
          </address>
        </div>
      </section>
    </>
  );
}
