import { SectionEditor } from "@/components/admin/SectionEditor";

export default async function Page({ searchParams }: PageProps<"/admin/content/pages">) {
  const { saved } = await searchParams;
  return <SectionEditor id="pages" saved={Boolean(saved)} />;
}
