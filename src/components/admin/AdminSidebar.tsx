'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  FolderKanban,
  Wrench,
  User,
  Mail,
  LogOut,
  Menu,
  Briefcase,
  GraduationCap,
  Award,
  MessageSquare,
} from 'lucide-react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { useState } from 'react'

const sidebarLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { href: '/admin/skills', label: 'Skills', icon: Wrench },
  { href: '/admin/experience', label: 'Experience', icon: Briefcase },
  { href: '/admin/education', label: 'Education', icon: GraduationCap },
  { href: '/admin/certificates', label: 'Certificates', icon: Award },
  { href: '/admin/testimonials', label: 'Testimonials', icon: MessageSquare },
  { href: '/admin/profile', label: 'Profile', icon: User },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
]

interface SidebarContentProps {
  pathname: string
  onClose?: () => void
  onLogout: () => void
}

function SidebarContent({ pathname, onClose, onLogout }: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <Link href="/admin" className="flex items-center gap-2" onClick={onClose}>
          <span className="text-xl font-bold bg-gradient-to-r from-primary via-primary/70 to-primary/40 bg-clip-text text-transparent logo-shimmer">
            Admin
          </span>
        </Link>
      </div>

      <Separator />

      <nav className="flex-1 p-4 space-y-1">
        {sidebarLinks.map((link) => {
          const Icon = link.icon
          const isActive =
            pathname === link.href || (link.href !== '/admin' && pathname.startsWith(link.href))

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                'group flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent/70 hover:text-accent-foreground'
              )}
            >
              <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              <span className="relative">
                {link.label}
                <span
                  className={cn(
                    'pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-primary/70 transition-transform duration-300',
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  )}
                />
              </span>
            </Link>
          )
        })}
      </nav>

      <Separator />

      <div className="p-4 space-y-2">
        <Button asChild variant="outline" className="w-full justify-start">
          <Link href="/" target="_blank">
            View Site
          </Link>
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  )
}

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    toast.success('Logged out successfully')
    router.push('/auth/login')
    router.refresh()
  }

  return (
    <>
      <aside className="hidden md:flex w-64 border-r bg-card flex-col h-screen sticky top-0">
        <SidebarContent pathname={pathname} onLogout={handleLogout} />
      </aside>

      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-background border-b p-4 flex items-center justify-between">
        <Link href="/admin" className="font-bold">
          Admin
        </Link>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <SidebarContent
              pathname={pathname}
              onClose={() => setIsOpen(false)}
              onLogout={handleLogout}
            />
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}
