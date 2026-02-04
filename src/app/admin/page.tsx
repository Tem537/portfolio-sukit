import Link from 'next/link'
import { FolderKanban, Wrench, Mail, Briefcase, GraduationCap, Award, MessageSquare } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { StatsCard } from '@/components/admin'

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const [
    projectsRes,
    skillsRes,
    messagesRes,
    experiencesRes,
    educationsRes,
    certificatesRes,
    testimonialsRes,
  ] = await Promise.all([
    supabase.from('projects').select('id', { count: 'exact', head: true }),
    supabase.from('skills').select('id', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('is_read', false),
    supabase.from('experiences').select('id', { count: 'exact', head: true }),
    supabase.from('educations').select('id', { count: 'exact', head: true }),
    supabase.from('certificates').select('id', { count: 'exact', head: true }),
    supabase.from('testimonials').select('id', { count: 'exact', head: true }),
  ])

  const stats = {
    projects: projectsRes.count || 0,
    skills: skillsRes.count || 0,
    unreadMessages: messagesRes.count || 0,
    experiences: experiencesRes.count || 0,
    educations: educationsRes.count || 0,
    certificates: certificatesRes.count || 0,
    testimonials: testimonialsRes.count || 0,
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your admin dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Projects"
          value={stats.projects}
          description="Projects in portfolio"
          icon={FolderKanban}
        />
        <StatsCard
          title="Skills"
          value={stats.skills}
          description="Technologies listed"
          icon={Wrench}
        />
        <StatsCard
          title="Unread Messages"
          value={stats.unreadMessages}
          description="New contact submissions"
          icon={Mail}
        />
        <StatsCard
          title="Experiences"
          value={stats.experiences}
          description="Work experience entries"
          icon={Briefcase}
        />
        <StatsCard
          title="Education"
          value={stats.educations}
          description="Education records"
          icon={GraduationCap}
        />
        <StatsCard
          title="Certificates"
          value={stats.certificates}
          description="Certifications"
          icon={Award}
        />
        <StatsCard
          title="Testimonials"
          value={stats.testimonials}
          description="Client reviews"
          icon={MessageSquare}
        />
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/admin/projects/new"
            className="p-4 border rounded-lg hover:bg-accent transition-colors"
          >
            <h3 className="font-medium">Add New Project</h3>
            <p className="text-sm text-muted-foreground">Create a new portfolio project</p>
          </Link>
          <Link
            href="/admin/messages"
            className="p-4 border rounded-lg hover:bg-accent transition-colors"
          >
            <h3 className="font-medium">View Messages</h3>
            <p className="text-sm text-muted-foreground">Check contact submissions</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
