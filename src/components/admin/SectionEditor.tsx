import { ContentForm } from "@/components/admin/ContentForm";
import { isAdmin } from "@/lib/auth";
import type { Img } from "@/lib/content";
import { getAt, getSection } from "@/lib/content-schema";
import { readContent } from "@/lib/store";

/** One admin editing page: loads the current content and shows the form for a section. */
export async function SectionEditor({ id, saved }: { id: string; saved: boolean }) {
  if (!(await isAdmin())) return null;
  const section = getSection(id);
  if (!section) return null;
  const content = await readContent();
  const values: Record<string, string | Img> = {};
  for (const field of section.groups.flatMap((g) => g.fields)) {
    values[field.path] = getAt(content, field.path) as string | Img;
  }

  return (
    <>
      <h1 className="mt-8 font-display text-3xl font-semibold">{section.title}</h1>
      <p className="mt-1 text-sm text-ink-soft">{section.intro}</p>
      {saved && (
        <p role="status" className="mt-6 max-w-3xl rounded-xl border border-green-300 bg-green-50 p-4 text-sm">
          Saved. The site is updated.
        </p>
      )}
      <ContentForm section={section} values={values} />
    </>
  );
}
