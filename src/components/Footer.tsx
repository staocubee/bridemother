import Link from "next/link";
import { addressLine, mapsUrl, phoneHref, whatsappLink, type Content } from "@/lib/content";
import { nav } from "@/lib/site";

export function Footer({ business }: { business: Content["business"] }) {
  return (
    <footer className="mt-auto bg-ink text-white/80">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-display text-2xl font-semibold text-white">{business.name}</p>
          <p className="mt-1 text-sm text-cream">{business.alsoKnownAs}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{business.footerText}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">Visit or call</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={mapsUrl(business)} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {addressLine(business)}
              </a>
            </li>
            <li>
              <a href={phoneHref(business)} className="hover:text-white">
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappLink(business.whatsappNumber)} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="hover:text-white">
                {business.email}
              </a>
            </li>
            {business.facebook && (
              <li>
                <a href={business.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Facebook
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page flex justify-between gap-4 py-5 text-xs text-white/60">
          <span>© {business.name}. All rights reserved.</span>
          <Link href="/admin" prefetch={false} className="hover:text-white">
            Admin
          </Link>
        </p>
      </div>
    </footer>
  );
}
