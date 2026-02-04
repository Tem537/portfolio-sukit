"use client";

import { useTranslations } from "@/i18n/context";
import { useLocale } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import type { Experience } from "@/types/database";
import { Calendar, MapPin, Building2, Briefcase, ExternalLink } from "lucide-react";
import { format, type Locale } from "date-fns";
import { th, enUS } from "date-fns/locale";

interface ExperienceTimelineProps {
  experiences: Experience[];
}

function formatDateRange(
  start: string,
  end: string | null,
  isCurrent: boolean,
  currentLabel: string,
  dateLocale: Locale
) {
  const startDate = format(new Date(start), "MMM yyyy", { locale: dateLocale });
  if (isCurrent) return `${startDate} - ${currentLabel}`;
  if (end) return `${startDate} - ${format(new Date(end), "MMM yyyy", { locale: dateLocale })}`;
  return startDate;
}

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  const t = useTranslations("experience");
  const locale = useLocale();
  const dateLocale = locale === "th" ? th : enUS;
  const currentLabel = t("current");

  if (experiences.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed rounded-2xl">
        <Briefcase className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
        <p className="text-muted-foreground">{t("noData")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {experiences.map((experience) => (
        <div
          key={experience.id}
          className="group relative rounded-2xl border bg-card transition-all duration-300 hover:shadow-lg hover:border-foreground/20"
        >
          {/* Current badge */}
          {experience.is_current && (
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
                {experience.position}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" />
                  {experience.company_url ? (
                    <a
                      href={experience.company_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-foreground transition-colors inline-flex items-center gap-1"
                    >
                      {experience.company}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span>{experience.company}</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {formatDateRange(
                      experience.start_date,
                      experience.end_date,
                      experience.is_current,
                      currentLabel,
                      dateLocale
                    )}
                  </span>
                </div>

                {experience.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    <span>{experience.location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Technologies */}
            {experience.technologies && experience.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {experience.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="text-xs font-normal"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            )}

            {/* Description */}
            {experience.description && (
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {experience.description}
              </p>
            )}

            {/* Details */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Responsibilities */}
              {experience.responsibilities && experience.responsibilities.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-3">{t("responsibilities")}</h4>
                  <ul className="space-y-2">
                    {experience.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-2 h-1 w-1 rounded-full bg-muted-foreground/50 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Achievements */}
              {experience.achievements && experience.achievements.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-3">{t("achievements")}</h4>
                  <ul className="space-y-2">
                    {experience.achievements.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="shrink-0">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
