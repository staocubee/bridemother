"use client";

import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/content";
import { WhatsAppIcon } from "./WhatsAppIcon";

const services = ["African outfits", "Alterations", "Hair braiding", "Catering", "Something else"];

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

/**
 * The old site emailed quote requests through a WordPress plugin. Every other
 * button on that site went to WhatsApp, so this form does the same: it opens a
 * WhatsApp chat with the customer's answers already typed in. No server needed.
 */
export function QuoteForm({ whatsappNumber }: { whatsappNumber: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const service = String(data.get("service") ?? "");
    const details = String(data.get("details") ?? "").trim();
    const message = `Hi! My name is ${name}. I'd like a quote for: ${service}.\n\n${details}`;
    window.open(whatsappLink(whatsappNumber, message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-semibold">
          Your name
        </label>
        <input id="name" name="name" type="text" required autoComplete="name" className={field} />
      </div>

      <div>
        <label htmlFor="service" className="text-sm font-semibold">
          What do you need?
        </label>
        <select id="service" name="service" required defaultValue={services[0]} className={field}>
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="details" className="text-sm font-semibold">
          Details
        </label>
        <textarea
          id="details"
          name="details"
          required
          rows={5}
          placeholder="For example: the outfit you saw, your size, the braid style you want, or the date and number of guests."
          className={field}
        />
      </div>

      <button type="submit" className="btn btn-whatsapp w-full sm:w-auto">
        <WhatsAppIcon />
        Send on WhatsApp
      </button>

      <p className="text-sm text-ink-soft" role="status">
        {sent
          ? "WhatsApp should have opened with your message ready. Press send there and we will reply as soon as possible."
          : "This opens WhatsApp with your message ready to send."}
      </p>
    </form>
  );
}
