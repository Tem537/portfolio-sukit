import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { createClient } from "@/lib/supabase/server";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("github_url, linkedin_url, twitter_url, email")
    .limit(1)
    .maybeSingle();

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer profile={profile} />
    </>
  );
}
