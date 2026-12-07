import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-28 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-3 font-display text-4xl font-semibold">We could not find that page</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">It may have moved when we rebuilt the site.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link href="/shop" className="btn btn-outline">
          Browse the shop
        </Link>
      </div>
    </div>
  );
}
