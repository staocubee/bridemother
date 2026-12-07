import { SectionEditor } from "@/components/admin/SectionEditor";

export default async function Page({ searchParams }: PageProps<"/admin/content/home">) {
  const { saved } = await searchParams;
  return <SectionEditor id="home" saved={Boolean(saved)} />;
}
