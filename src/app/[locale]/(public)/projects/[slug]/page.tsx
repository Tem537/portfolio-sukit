import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getServerTranslations } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/i18n/navigation";
import { ProjectContent, ProjectEmbed } from "@/components/projects";
import { format } from "date-fns";
import { th, enUS } from "date-fns/locale";
import type { Project } from "@/types/database";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  const project = data as Project | null;
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description || undefined,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  const t = await getServerTranslations(locale, "projects");
  const dateLocale = locale === "th" ? th : enUS;

  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  const project = data as Project | null;

  if (!project) notFound();

  return (
    <article className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Button asChild variant="ghost" size="sm">
          <Link href="/projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t("backToProjects")}
          </Link>
        </Button>
      </div>

      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <time dateTime={project.created_at}>
              {format(new Date(project.created_at), "d MMMM yyyy", { locale: dateLocale })}
            </time>
          </div>
          {project.is_featured && <Badge>{t("featured")}</Badge>}
        </div>
      </header>

      {/* แสดงหน้าเว็บจริง (embed) เต็มพื้นที่ */}
      {project.demo_url ? (
        <ProjectEmbed url={project.demo_url} title={project.title} />
      ) : project.thumbnail_url ? (
        <div className="relative aspect-video rounded-lg overflow-hidden bg-muted mb-8">
          <Image
            src={project.thumbnail_url}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      ) : null}

      <div className="flex flex-wrap gap-4 mb-8">
        {project.demo_url && (
          <Button asChild size="lg">
            <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              {t("viewDemo")}
            </a>
          </Button>
        )}
        {project.github_url && (
          <Button asChild variant="outline" size="lg">
            <a href={project.github_url} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              {t("viewCode")}
            </a>
          </Button>
        )}
      </div>

      <Separator className="my-8" />

      {project.technologies && project.technologies.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">{t("technologiesUsed")}</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </section>
      )}

      {project.content && (
        <section className="rounded-lg border bg-card p-6 md:p-8">
          <h2 className="text-lg font-semibold mb-5">{t("projectDetails")}</h2>
          <ProjectContent content={project.content} />
        </section>
      )}
    </article>
  );
}
