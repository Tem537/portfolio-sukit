import { createClient } from "@/lib/supabase/server";
import { HeroSection, FeaturedProjects, SkillsSection } from "@/components/home";

export default async function HomePage() {
  const supabase = await createClient();

  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("sort_order", { ascending: true })
    .limit(6);

  const { data: skills } = await supabase
    .from("skills")
    .select("*")
    .order("sort_order", { ascending: true });

  const stats = {
    projects: projects?.length ?? 0,
    skills: skills?.length ?? 0,
  };

  return (
    <>
      <HeroSection profile={profiles} stats={stats} />
      <FeaturedProjects projects={projects || []} />
      <SkillsSection skills={skills || []} />
    </>
  );
}
