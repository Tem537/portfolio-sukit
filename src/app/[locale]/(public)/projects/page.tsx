import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getServerTranslations } from "@/i18n/translations";
import { ProjectGrid } from "@/components/projects";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "projects");
  return { title: t("metaTitle"), description: t("metaDesc") };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "projects");

  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("title")}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{t("subtitle")}</p>
      </div>
      <ProjectGrid projects={projects || []} />
    </div>
  );
}
