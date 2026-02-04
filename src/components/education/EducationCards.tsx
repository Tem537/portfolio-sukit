"use client";

import { useTranslations } from "@/i18n/context";
import { useLocale } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import type { Education } from "@/types/database";
import { Calendar, MapPin, GraduationCap, BookOpen } from "lucide-react";
import { format, type Locale } from "date-fns";
import { th, enUS } from "date-fns/locale";

interface EducationCardsProps {
  educations: Education[];
}

function formatDateRange(
  start: string,
  end: string | null,
  isCurrent: boolean,
  currentLabel: string,
  dateLocale: Locale
) {
  const startDate = format(start ? new Date(start) : new Date(), "MMM yyyy", { locale: dateLocale });
  if (isCurrent) return `${startDate} - ${currentLabel}`;
  if (end) return `${startDate} - ${format(new Date(end), "MMM yyyy", { locale: dateLocale })}`;
  return startDate;
}

export function EducationCards({ educations }: EducationCardsProps) {
  const t = useTranslations("education");
  const locale = useLocale();
  const dateLocale = locale === "th" ? th : enUS;
  const currentLabel = t("current");

  if (educations.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed rounded-2xl">
        <GraduationCap className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
        <p className="text-muted-foreground">{t("noData")}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {educations.map((edu) => (
        <div
          key={edu.id}
          className="group relative rounded-2xl border bg-card transition-all duration-300 hover:shadow-lg hover:border-foreground/20"
        >
          {/* Current badge */}
          {edu.is_current && (
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-foreground text-background text-xs font-medium">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-background opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-background"></span>
              </span>
              {currentLabel}
            </div>
          )}

          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="mb-6">
              <h3 className="text-xl md:text-2xl font-semibold mb-3">
                {edu.degree}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  <span>{edu.institution}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {formatDateRange(edu.start_date, edu.end_date, edu.is_current, currentLabel, dateLocale)}
                  </span>
                </div>

                {edu.gpa && (
                  <span className="px-2 py-0.5 rounded bg-muted text-xs font-medium">
                    {t("gpa")} {edu.gpa}
                  </span>
                )}
              </div>
            </div>

            {/* Field of Study */}
            {edu.field_of_study && (
              <div className="mb-4 text-sm">
                <span className="font-medium">{t("fieldOfStudy")}: </span>
                <span className="text-muted-foreground">{edu.field_of_study}</span>
              </div>
            )}

            {/* Description */}
            {edu.description && (
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {edu.description}
              </p>
            )}

            {/* Courses */}
            {edu.courses && edu.courses.length > 0 && (
              <div className="pt-4 border-t">
                <h4 className="text-sm font-medium flex items-center gap-2 mb-3">
                  <BookOpen className="h-4 w-4" />
                  {t("relatedCourses")}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {edu.courses.map((course, idx) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="text-xs font-normal"
                    >
                      {course}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
