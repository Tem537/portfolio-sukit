import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getServerTranslations } from "@/i18n/translations";
import { EducationCards } from "@/components/education";
import type { Education } from "@/types/database";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "education");
  return { title: t("metaTitle"), description: t("metaDesc") };
}

export default async function EducationPage({ params }: Props) {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "education");

  const supabase = await createClient();
  const { data } = await supabase
    .from("educations")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("start_date", { ascending: false });

  const educations = (data || []) as Education[];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              {t("title")}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t("subtitle")}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <EducationCards educations={educations} />
      </div>
    </div>
  );
}
