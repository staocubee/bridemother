import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { enquiryMessage, formatPrice, productImage } from "@/lib/catalogue";
import { addressLine, categoryLabel, whatsappLink } from "@/lib/content";
import { getContent, getProductPage, getProducts } from "@/lib/store";

export async function generateStaticParams() {
  return (await getProducts()).map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getProductPage(slug))?.product;
  if (!product) return {};
  const { business } = await getContent();
  return {
    title: product.name,
    description: `${product.description} Available from ${business.name} in ${business.city}. Message us on WhatsApp for the price and sizes.`,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      images: [{ url: productImage(product), width: product.width, height: product.height, alt: product.name }],
    },
  };
}

export default function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  // The item is looked up inside <Suspense> so the page frame can be sent at
  // once for any address, including items added after the site was built.
  return (
    <Suspense fallback={<div className="container-page min-h-[70vh] py-10" aria-busy="true" />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await getProductPage(slug);
  if (!found) notFound();
  const { product, related } = found;
  const { business, categories } = await getContent();
  const category = categoryLabel(categories, product.category);

  return (
    <div className="container-page py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
        <Link href="/shop" className="underline-offset-4 hover:text-ink hover:underline">
          Shop
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span>{category}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-3xl bg-sand">
          <Image
            src={productImage(product)}
            alt={product.name}
            width={product.width}
            height={product.height}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full"
          />
        </div>

        <div className="lg:py-6">
          <p className="eyebrow">{category}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-semibold text-balance">{product.name}</h1>
          <p className="mt-4 text-xl font-semibold">{formatPrice(product)}</p>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{product.description}</p>

          <a
            href={whatsappLink(business.whatsappNumber, enquiryMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mt-8 w-full py-4 text-base sm:w-auto"
          >
            <WhatsAppIcon />
            {product.price === undefined ? "Ask for the price on WhatsApp" : "Order on WhatsApp"}
          </a>

          <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
            <div className="flex gap-4 py-4">
              <dt className="w-28 shrink-0 font-semibold">Reference</dt>
              <dd className="text-ink-soft">{product.ref}. Quote this when you message or call us.</dd>
            </div>
            <div className="flex gap-4 py-4">
              <dt className="w-28 shrink-0 font-semibold">Sizes</dt>
              <dd className="text-ink-soft">Ask us what is in stock. We do alterations in store for a proper fit.</dd>
            </div>
            <div className="flex gap-4 py-4">
              <dt className="w-28 shrink-0 font-semibold">See it</dt>
              <dd className="text-ink-soft">{addressLine(business)}</dd>
            </div>
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl font-semibold">More in {category.toLowerCase()}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.slug}>
                <ProductCard product={item} category={category} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
