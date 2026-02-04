"use client";

import { useTranslations } from "@/i18n/context";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Skill } from "@/types/database";

interface SkillsSectionProps {
  skills: Skill[];
}

type SkillLevelKey = "skillLevelBasic" | "skillLevelIntermediate" | "skillLevelAdvanced" | "skillLevelExpert";

function getLevelKey(proficiency: number): SkillLevelKey {
  if (proficiency <= 25) return "skillLevelBasic";
  if (proficiency <= 50) return "skillLevelIntermediate";
  if (proficiency <= 75) return "skillLevelAdvanced";
  return "skillLevelExpert";
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const t = useTranslations("home");

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  if (skills.length === 0) return null;

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("skillsTitle")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("skillsDesc")}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {categorySkills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-sm font-medium">{skill.name}</span>
                      <Badge variant="secondary" className="shrink-0 text-xs font-normal">
                        {t(getLevelKey(skill.proficiency))}
                      </Badge>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
