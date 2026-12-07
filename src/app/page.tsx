import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getProducts } from "@/lib/store";
import { addressLine, mapsUrl, site, whatsappLink } from "@/lib/site";

const services = [
  {
    title: "African outfits",
    text: "Explore a wide range of African outfits until you find the one that suits you. Good quality at a price you cannot resist.",
    link: { href: "/shop", label: "Browse the shop" },
  },
  {
    title: "Alterations",
    text: "Alteration brings the best out of your material and design. Making it fit without regret is our goal.",
    link: { href: whatsappLink("Hi Bride Mother! I'd like to ask about an alteration."), label: "Ask about a fitting" },
  },
  {
    title: "Hair braiding",
    text: "Thinking of getting braided up and need ideas, or have a style in mind? We have you covered with black and coloured braided styles.",
    link: { href: "#braiding", label: "See our braids" },
  },
  {
    title: "Catering",
    text: "From pricing to presentation, packaging, delivery and taste. For your party or gathering, we have your “Item 7” covered.",
    link: { href: "#catering", label: "See our catering" },
  },
];

const braids = [
  { src: "/images/services/braids-twists.jpg", alt: "Long two-tone twists, seen from the side" },
  { src: "/images/services/braids-box.jpg", alt: "Shoulder-length box braids, seen from behind" },
  { src: "/images/services/braids-curled-ends.jpg", alt: "Braids finished with curled ends" },
  { src: "/images/services/braids-long-twists.jpg", alt: "Waist-length twists" },
];

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream">
              {site.alsoKnownAs} · Tampa, Florida
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] font-semibold text-balance sm:text-5xl lg:text-6xl">
              African outfits, alterations and hair braiding <em className="text-cream">at their best.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Your number one one-stop shop. Let us give you a taste of elegance, with a new outfit, a perfect fit, or
              fresh braids.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-cream">
                Shop the collection
              </Link>
              <a
                href={whatsappLink()}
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
              <Image
                src="/images/founder/coral-gele.jpg"
                alt={`${site.founder} in a white lace blouse, coral wrapper and coral gele`}
                fill
                priority
                sizes="(min-width: 1024px) 30vw, 60vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 flex flex-col gap-3 sm:gap-4">
              <div className="relative flex-1 overflow-hidden rounded-3xl">
                <Image
                  src="/images/shop/yellow-turquoise-lace-gown.jpg"
                  alt="Yellow and turquoise lace gown on display in the store"
                  fill
                  priority
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="relative flex-1 overflow-hidden rounded-3xl">
                <Image
                  src="/images/shop/royal-blue-gele-lace-set.jpg"
                  alt="Royal blue gele head tie with matching lace"
                  fill
                  priority
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container-page py-20">
        <p className="eyebrow">What we do</p>
        <h2 className="heading mt-3 max-w-2xl">A few things we are great at</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          We are your go-to for African outfit selection, alterations, hair styling and catering. We are good at what we
          do, and a trial will convince you.
        </p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <li key={service.title} className="flex flex-col rounded-2xl border border-line bg-white p-6">
              <span className="font-display text-sm font-semibold text-brand-deep">0{index + 1}</span>
              <h3 className="mt-3 font-display text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{service.text}</p>
              <a
                href={service.link.href}
                {...(service.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-5 text-sm font-semibold text-brand-deep underline-offset-4 hover:underline"
              >
                {service.link.label} →
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured pieces */}
      <section className="bg-sand py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">From the store</p>
              <h2 className="heading mt-3">Pieces in our collection</h2>
            </div>
            <Link href="/shop" className="btn btn-outline">
              View all {products.length} pieces
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {featured.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hair braiding */}
      <section id="braiding" className="container-page py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
          <div>
            <p className="eyebrow">{site.alsoKnownAs}</p>
            <h2 className="heading mt-3">Braids done to taste and elegance</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              No matter where the hairstyle comes from, we braid it to your taste. Bring a picture of the style you
              want, or let us suggest one that complements you.
            </p>
            <a
              href={whatsappLink("Hi Bride Mother! I'd like to book a hair braiding appointment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-7"
            >
              <WhatsAppIcon />
              Book a braiding appointment
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {braids.map((photo) => (
              <li key={photo.src} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 15vw, (min-width: 640px) 25vw, 50vw" className="object-cover" />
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
              <Image
                src="/images/services/catering-party-setup.jpg"
                alt="A party room set with white and royal blue tables, chair covers and gold balloons"
                fill
                sizes="(min-width: 1024px) 33vw, 66vw"
                className="object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/images/services/catering-jollof.jpg"
                alt="A large pot of jollof rice"
                fill
                sizes="(min-width: 1024px) 17vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">Catering</p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
              Food for your party, done properly
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              From pricing to presentation, packaging, delivery and taste, our catering service is top-notch. For mini
              parties and gatherings, we have your “Item 7” covered.
            </p>
            <a
              href={whatsappLink("Hi Bride Mother! I'd like a catering quote for an event.")}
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
              The secret of our success is <em>simple.</em>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Tenacity, and customers who leave satisfied. {site.name} is led by {site.founder}, and from our store
              assistants to our alteration experts, hair experts and catering staff, we provide professional service
              with a professional touch.
            </p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="font-display text-lg font-semibold">Outfits</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">Elegant on the rack, and elegant on our clients.</dd>
              </div>
              <div>
                <dt className="font-display text-lg font-semibold">Alterations</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">We bring out the best in your cloth.</dd>
              </div>
              <div>
                <dt className="font-display text-lg font-semibold">Hair braiding</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">Styles that complement your beauty and appearance.</dd>
              </div>
              <div>
                <dt className="font-display text-lg font-semibold">Catering</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">Good food for your parties and gatherings.</dd>
              </div>
            </dl>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-sand">
              <Image
                src="/images/founder/in-store-white.jpg"
                alt={`${site.founder} in the store, wearing a white lace gown`}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl bg-sand">
              <Image
                src="/images/founder/seaside.jpg"
                alt={`${site.founder} by the sea, wearing a champagne lace outfit and a burgundy gele`}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="container-page pb-20">
        <div className="grid gap-8 rounded-3xl bg-ink p-8 text-white sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
              Say hi. <span className="font-normal text-cream italic">It only takes a minute.</span>
            </h2>
            <p className="mt-4 max-w-xl text-white/80">
              Message us for prices, sizes and appointments, or come and see everything in person at the store.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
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
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {addressLine}
              </a>
            </p>
            <p>
              <a href={`tel:${site.phoneE164}`} className="underline-offset-4 hover:underline">
                {site.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </section>
    </>
  );
}
