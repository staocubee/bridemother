"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header({ shortName, whatsappHref }: { shortName: string; whatsappHref: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/images/emblem.png" alt="" width={40} height={40} className="rounded-full" priority />
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-wide">{shortName}</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-ink-soft">Africa</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-ink-soft hover:text-ink">
              {item.label}
            </Link>
          ))}
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp px-5 py-2.5">
            <WhatsAppIcon className="size-4" />
            WhatsApp us
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-paper md:hidden">
          <div className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-line py-3.5 text-base font-medium"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp my-4">
              <WhatsAppIcon />
              WhatsApp us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
