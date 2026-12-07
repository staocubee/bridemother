import { SectionEditor } from "@/components/admin/SectionEditor";

export default async function Page({ searchParams }: PageProps<"/admin/content/business">) {
  const { saved } = await searchParams;
  return <SectionEditor id="business" saved={Boolean(saved)} />;
}
