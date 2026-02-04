import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getServerTranslations } from "@/i18n/translations";
import type { Profile, Experience, Education, Skill } from "@/types/database";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Github, Linkedin, Globe, Calendar, MapPin, Building2, GraduationCap } from "lucide-react";
import { format } from "date-fns";
import { th, enUS } from "date-fns/locale";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "about");
  return {
    title: t("metaTitle"),
    description: t("metaDesc"),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "about");
  const tExp = await getServerTranslations(locale, "experience");
  const dateLocale = locale === "th" ? th : enUS;

  const supabase = await createClient();

  const { data: profileData } = await supabase
    .from("profiles")
    .select("*")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const profile = profileData as Profile | null;

  const { data: expData } = await supabase
    .from("experiences")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("start_date", { ascending: false })
    .limit(2);

  const { data: eduData } = await supabase
    .from("educations")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("start_date", { ascending: false })
    .limit(2);

  const { data: skillsData } = await supabase
    .from("skills")
    .select("*")
    .order("sort_order", { ascending: true })
    .limit(8);

  const experiences = (expData || []) as Experience[];
  const educations = (eduData || []) as Education[];
  const skills = (skillsData || []) as Skill[];

  const currentLabel = tExp("current");
  const formatDateRange = (start: string, end: string | null, isCurrent: boolean) => {
    const startDate = format(start ? new Date(start) : new Date(), "MMM yyyy", { locale: dateLocale });
    if (isCurrent) return `${startDate} - ${currentLabel}`;
    if (end) return `${startDate} - ${format(new Date(end), "MMM yyyy", { locale: dateLocale })}`;
    return startDate;
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="shrink-0">
            <Avatar className="h-32 w-32 border-2 border-primary/40 shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:scale-105">
              <AvatarImage src={profile?.avatar_url || undefined} alt={profile?.full_name || t("profileAvatar")} />
              <AvatarFallback className="text-3xl font-semibold">
                {profile?.full_name?.charAt(0) || "S"}
              </AvatarFallback>
            </Avatar>
          </div>

          <div className="space-y-3 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold">
              {profile?.full_name || t("title")}
            </h1>
            <p className="text-primary text-lg md:text-xl">
              <span className="typewriter">
                {profile?.title || t("defaultTitle")}
              </span>
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {profile?.bio || t("bioPlaceholder")}
            </p>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border bg-card/60 p-4 space-y-2 transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
            <h3 className="text-sm font-semibold text-muted-foreground mb-1">{t("contactChannels")}</h3>
            <ul className="space-y-2 text-sm">
              {profile?.email && (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" />
                  <span>{profile.email}</span>
                </li>
              )}
              {profile?.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{profile.phone}</span>
                </li>
              )}
            </ul>
          </div>

          <div className="rounded-xl border bg-card/60 p-4 space-y-2 transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
            <h3 className="text-sm font-semibold text-muted-foreground mb-1">{t("otherLinks")}</h3>
            <ul className="space-y-2 text-sm">
              {profile?.github_url && (
                <li className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-primary" />
                  <a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
                </li>
              )}
              {profile?.linkedin_url && (
                <li className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-primary" />
                  <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
                </li>
              )}
              {profile?.website_url && (
                <li className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-primary" />
                  <a href={profile.website_url} target="_blank" rel="noopener noreferrer" className="hover:underline">Website</a>
                </li>
              )}
            </ul>
          </div>
        </section>

        {skills.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">{t("skillsTitle")}</h2>
            <p className="text-sm text-muted-foreground">{t("skillsDesc")}</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill.id} variant="secondary">{skill.name}</Badge>
              ))}
            </div>
          </section>
        )}

        {(experiences.length > 0 || educations.length > 0) && (
          <section className="grid gap-4 md:grid-cols-2">
            {experiences.length > 0 && (
              <Card className="transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" />
                    {t("latestExperience")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-1">
                      <p className="font-medium">{exp.position}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        <span>{exp.company}</span>
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDateRange(exp.start_date, exp.end_date, exp.is_current)}</span>
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {educations.length > 0 && (
              <Card className="transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    {t("educationSummary")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {educations.map((edu) => (
                    <div key={edu.id} className="space-y-1">
                      <p className="font-medium">{edu.degree}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{edu.institution}</span>
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDateRange(edu.start_date, edu.end_date, edu.is_current)}</span>
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
