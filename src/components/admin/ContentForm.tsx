"use client";

import { useState, useTransition, type FormEvent } from "react";
import { saveContent } from "@/app/admin/actions";
import type { Img } from "@/lib/content";
import type { Field, Section } from "@/lib/content-schema";
import { shrinkPhoto, type ShrunkPhoto } from "@/lib/shrink";

const input =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

/** Vercel accepts about 4.5 MB per save, so stop before that with a clear message. */
const MAX_UPLOAD_BYTES = 3.5 * 1024 * 1024;

type Values = Record<string, string | Img>;

export function ContentForm({ section, values }: { section: Section; values: Values }) {
  const [photos, setPhotos] = useState<Record<string, ShrunkPhoto>>({});
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  async function choosePhoto(path: string, file: File | undefined) {
    setError(null);
    if (!file) {
      setPhotos((current) => Object.fromEntries(Object.entries(current).filter(([key]) => key !== path)));
      return;
    }
    try {
      const photo = await shrinkPhoto(file);
      setPhotos((current) => ({ ...current, [path]: photo }));
    } catch {
      setError("That photo could not be read. Try a JPG or PNG.");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    for (const key of [...data.keys()]) if (key.startsWith("file:")) data.delete(key);
    let total = 0;
    for (const [path, photo] of Object.entries(photos)) {
      data.set(`img:${path}`, photo.blob, "photo.jpg");
      total += photo.blob.size;
    }
    if (total > MAX_UPLOAD_BYTES) {
      setError("That is too many new photos for one save. Save two or three at a time.");
      return;
    }
    setError(null);
    startTransition(async () => {
      const result = await saveContent(section.id, data);
      if (result?.error) setError(result.error);
    });
  }

  function renderField(field: Field) {
    const id = `field-${field.path}`;
    const helpId = field.help ? `${id}-help` : undefined;
    const help = field.help && (
      <p id={helpId} className="mt-1.5 text-xs text-ink-soft">
        {field.help}
      </p>
    );

    if (field.type === "image") {
      const current = values[field.path] as Img;
      return (
        <fieldset key={field.path} className="rounded-2xl border border-line p-4">
          <legend className="px-1 text-sm font-semibold">{field.label}</legend>
          <div className="flex flex-wrap gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- may be a local preview of a file not yet uploaded */}
            <img src={photos[field.path]?.preview ?? current.src} alt="" className="size-28 rounded-xl bg-sand object-cover" />
            <div className="min-w-0 flex-1 basis-64">
              <label htmlFor={`${id}-file`} className="text-xs font-semibold text-ink-soft">
                Replace the photo
              </label>
              <input
                id={`${id}-file`}
                name={`file:${field.path}`}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => choosePhoto(field.path, event.target.files?.[0])}
                className="mt-1 block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
              />
              <label htmlFor={`${id}-alt`} className="mt-3 block text-xs font-semibold text-ink-soft">
                What the photo shows, for people who cannot see it
              </label>
              <input id={`${id}-alt`} name={`alt:${field.path}`} required maxLength={200} defaultValue={current.alt} className={input} />
            </div>
          </div>
        </fieldset>
      );
    }

    const shared = {
      id,
      name: `f:${field.path}`,
      required: !field.optional,
      defaultValue: values[field.path] as string,
      "aria-describedby": helpId,
      className: input,
    };
    return (
      <div key={field.path}>
        <label htmlFor={id} className="text-sm font-semibold">
          {field.label}
        </label>
        {field.type === "textarea" ? <textarea {...shared} rows={4} maxLength={1500} /> : <input {...shared} maxLength={200} />}
        {help}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 max-w-3xl space-y-8">
      {section.groups.map((group) => (
        <section key={group.title} className="rounded-2xl border border-line bg-white p-5 sm:p-7">
          <h2 className="font-display text-xl font-semibold">{group.title}</h2>
          <div className="mt-5 space-y-5">{group.fields.map(renderField)}</div>
        </section>
      ))}

      <div className="sticky bottom-0 -mx-2 flex flex-wrap items-center gap-4 border-t border-line bg-paper/95 px-2 py-4 backdrop-blur">
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
          {pending ? "Saving…" : "Save changes"}
        </button>
        {error && (
          <p role="alert" className="text-sm font-medium text-red-700">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
