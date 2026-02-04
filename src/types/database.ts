export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          title: string | null
          bio: string | null
          email: string | null
          phone: string | null
          github_url: string | null
          linkedin_url: string | null
          twitter_url: string | null
          website_url: string | null
          resume_url: string | null
          avatar_url: string | null
          updated_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          title?: string | null
          bio?: string | null
          email?: string | null
          phone?: string | null
          github_url?: string | null
          linkedin_url?: string | null
          twitter_url?: string | null
          website_url?: string | null
          resume_url?: string | null
          avatar_url?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string | null
          title?: string | null
          bio?: string | null
          email?: string | null
          phone?: string | null
          github_url?: string | null
          linkedin_url?: string | null
          twitter_url?: string | null
          website_url?: string | null
          resume_url?: string | null
          avatar_url?: string | null
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          slug: string
          description: string | null
          content: string | null
          thumbnail_url: string | null
          demo_url: string | null
          github_url: string | null
          technologies: string[]
          is_featured: boolean
          is_published: boolean
          created_at: string
          updated_at: string
          sort_order: number
        }
        Insert: {
          id?: string
          title: string
          slug: string
          description?: string | null
          content?: string | null
          thumbnail_url?: string | null
          demo_url?: string | null
          github_url?: string | null
          technologies?: string[]
          is_featured?: boolean
          is_published?: boolean
          created_at?: string
          updated_at?: string
          sort_order?: number
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          description?: string | null
          content?: string | null
          thumbnail_url?: string | null
          demo_url?: string | null
          github_url?: string | null
          technologies?: string[]
          is_featured?: boolean
          is_published?: boolean
          created_at?: string
          updated_at?: string
          sort_order?: number
        }
      }
      blog_posts: {
        Row: {
          id: string
          title: string
          slug: string
          excerpt: string | null
          content: string | null
          cover_image_url: string | null
          tags: string[]
          is_published: boolean
          published_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          excerpt?: string | null
          content?: string | null
          cover_image_url?: string | null
          tags?: string[]
          is_published?: boolean
          published_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          excerpt?: string | null
          content?: string | null
          cover_image_url?: string | null
          tags?: string[]
          is_published?: boolean
          published_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      skills: {
        Row: {
          id: string
          name: string
          category: string
          proficiency: number
          icon_url: string | null
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          category: string
          proficiency?: number
          icon_url?: string | null
          sort_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          category?: string
          proficiency?: number
          icon_url?: string | null
          sort_order?: number
          created_at?: string
        }
      }
      contact_messages: {
        Row: {
          id: string
          name: string
          email: string
          subject: string | null
          message: string
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          subject?: string | null
          message: string
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          subject?: string | null
          message?: string
          is_read?: boolean
          created_at?: string
        }
      }
      experiences: {
        Row: {
          id: string
          company: string
          position: string
          description: string | null
          responsibilities: string[]
          achievements: string[]
          technologies: string[]
          start_date: string
          end_date: string | null
          is_current: boolean
          location: string | null
          company_url: string | null
          company_logo_url: string | null
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company: string
          position: string
          description?: string | null
          responsibilities?: string[]
          achievements?: string[]
          technologies?: string[]
          start_date: string
          end_date?: string | null
          is_current?: boolean
          location?: string | null
          company_url?: string | null
          company_logo_url?: string | null
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company?: string
          position?: string
          description?: string | null
          responsibilities?: string[]
          achievements?: string[]
          technologies?: string[]
          start_date?: string
          end_date?: string | null
          is_current?: boolean
          location?: string | null
          company_url?: string | null
          company_logo_url?: string | null
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      educations: {
        Row: {
          id: string
          institution: string
          degree: string
          field_of_study: string | null
          description: string | null
          courses: string[]
          achievements: string[]
          start_date: string
          end_date: string | null
          is_current: boolean
          location: string | null
          gpa: string | null
          institution_url: string | null
          institution_logo_url: string | null
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          institution: string
          degree: string
          field_of_study?: string | null
          description?: string | null
          courses?: string[]
          achievements?: string[]
          start_date: string
          end_date?: string | null
          is_current?: boolean
          location?: string | null
          gpa?: string | null
          institution_url?: string | null
          institution_logo_url?: string | null
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          institution?: string
          degree?: string
          field_of_study?: string | null
          description?: string | null
          courses?: string[]
          achievements?: string[]
          start_date?: string
          end_date?: string | null
          is_current?: boolean
          location?: string | null
          gpa?: string | null
          institution_url?: string | null
          institution_logo_url?: string | null
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      certificates: {
        Row: {
          id: string
          title: string
          issuer: string
          description: string | null
          issue_date: string | null
          expiry_date: string | null
          credential_id: string | null
          credential_url: string | null
          certificate_image_url: string | null
          issuer_logo_url: string | null
          display_mode: string | null
          rotation: number
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          issuer: string
          description?: string | null
          issue_date?: string | null
          expiry_date?: string | null
          credential_id?: string | null
          credential_url?: string | null
          certificate_image_url?: string | null
          issuer_logo_url?: string | null
          display_mode?: string | null
          rotation?: number
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          issuer?: string
          description?: string | null
          issue_date?: string | null
          expiry_date?: string | null
          credential_id?: string | null
          credential_url?: string | null
          certificate_image_url?: string | null
          issuer_logo_url?: string | null
          display_mode?: string | null
          rotation?: number
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      testimonials: {
        Row: {
          id: string
          name: string
          role: string | null
          company: string | null
          content: string
          avatar_url: string | null
          rating: number | null
          is_featured: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          role?: string | null
          company?: string | null
          content: string
          avatar_url?: string | null
          rating?: number | null
          is_featured?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          role?: string | null
          company?: string | null
          content?: string
          avatar_url?: string | null
          rating?: number | null
          is_featured?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

// Helper types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Project = Database['public']['Tables']['projects']['Row']
export type BlogPost = Database['public']['Tables']['blog_posts']['Row']
export type Skill = Database['public']['Tables']['skills']['Row']
export type ContactMessage = Database['public']['Tables']['contact_messages']['Row']
export type Experience = Database['public']['Tables']['experiences']['Row']
export type Education = Database['public']['Tables']['educations']['Row']
export type Certificate = Database['public']['Tables']['certificates']['Row']
export type Testimonial = Database['public']['Tables']['testimonials']['Row']

export type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
export type ProjectInsert = Database['public']['Tables']['projects']['Insert']
export type BlogPostInsert = Database['public']['Tables']['blog_posts']['Insert']
export type SkillInsert = Database['public']['Tables']['skills']['Insert']
export type ContactMessageInsert = Database['public']['Tables']['contact_messages']['Insert']
export type ExperienceInsert = Database['public']['Tables']['experiences']['Insert']
export type EducationInsert = Database['public']['Tables']['educations']['Insert']
export type CertificateInsert = Database['public']['Tables']['certificates']['Insert']
export type TestimonialInsert = Database['public']['Tables']['testimonials']['Insert']

export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']
export type ProjectUpdate = Database['public']['Tables']['projects']['Update']
export type BlogPostUpdate = Database['public']['Tables']['blog_posts']['Update']
export type SkillUpdate = Database['public']['Tables']['skills']['Update']
export type ContactMessageUpdate = Database['public']['Tables']['contact_messages']['Update']
export type ExperienceUpdate = Database['public']['Tables']['experiences']['Update']
export type EducationUpdate = Database['public']['Tables']['educations']['Update']
export type CertificateUpdate = Database['public']['Tables']['certificates']['Update']
export type TestimonialUpdate = Database['public']['Tables']['testimonials']['Update']
