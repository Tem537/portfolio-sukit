import { z } from 'zod'

// Contact form validation
export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>

// Project form validation
export const projectFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens only'),
  description: z.string().optional(),
  content: z.string().optional(),
  thumbnail_url: z.string().url().optional().or(z.literal('')),
  demo_url: z.string().url().optional().or(z.literal('')),
  github_url: z.string().url().optional().or(z.literal('')),
  technologies: z.array(z.string()).default([]),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(false),
  sort_order: z.number().default(0),
})

export type ProjectFormValues = z.infer<typeof projectFormSchema>

// Skill form validation
export const skillFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().min(1, 'Category is required'),
  proficiency: z.number().min(0).max(100).default(50),
  icon_url: z.string().url().optional().or(z.literal('')),
  sort_order: z.number().default(0),
})

export type SkillFormValues = z.infer<typeof skillFormSchema>

// Profile form validation
export const profileFormSchema = z.object({
  full_name: z.string().optional(),
  title: z.string().optional(),
  bio: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  github_url: z.string().url().optional().or(z.literal('')),
  linkedin_url: z.string().url().optional().or(z.literal('')),
  twitter_url: z.string().url().optional().or(z.literal('')),
  website_url: z.string().url().optional().or(z.literal('')),
  resume_url: z.string().url().optional().or(z.literal('')),
  avatar_url: z.string().url().optional().or(z.literal('')),
})

export type ProfileFormValues = z.infer<typeof profileFormSchema>

// Login form validation
export const loginFormSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type LoginFormValues = z.infer<typeof loginFormSchema>

// Experience form validation
export const experienceFormSchema = z.object({
  company: z.string().min(1, 'Company is required'),
  position: z.string().min(1, 'Position is required'),
  description: z.string().optional(),
  responsibilities: z.array(z.string()).default([]),
  achievements: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  start_date: z.string().min(1, 'Start date is required'),
  end_date: z.string().optional().or(z.literal('')),
  is_current: z.boolean().default(false),
  location: z.string().optional(),
  company_url: z.string().url().optional().or(z.literal('')),
  company_logo_url: z.string().url().optional().or(z.literal('')),
  sort_order: z.number().default(0),
})

export type ExperienceFormValues = z.infer<typeof experienceFormSchema>

// Education form validation
export const educationFormSchema = z.object({
  institution: z.string().min(1, 'Institution is required'),
  degree: z.string().min(1, 'Degree is required'),
  field_of_study: z.string().optional(),
  description: z.string().optional(),
  courses: z.array(z.string()).default([]),
  achievements: z.array(z.string()).default([]),
  start_date: z.string().min(1, 'Start date is required'),
  end_date: z.string().optional().or(z.literal('')),
  is_current: z.boolean().default(false),
  location: z.string().optional(),
  gpa: z.string().optional(),
  institution_url: z.string().url().optional().or(z.literal('')),
  institution_logo_url: z.string().url().optional().or(z.literal('')),
  sort_order: z.number().default(0),
})

export type EducationFormValues = z.infer<typeof educationFormSchema>

// Certificate form validation
export const certificateFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  issuer: z.string().min(1, 'Issuer is required'),
  description: z.string().optional(),
  issue_date: z.string().optional().or(z.literal('')),
  expiry_date: z.string().optional().or(z.literal('')),
  credential_id: z.string().optional(),
  credential_url: z.string().url().optional().or(z.literal('')),
  certificate_image_url: z.string().url().optional().or(z.literal('')),
  issuer_logo_url: z.string().url().optional().or(z.literal('')),
  display_mode: z.enum(['contain', 'cover']).default('cover'),
  rotation: z.number().min(-180).max(180).default(0),
  sort_order: z.number().default(0),
})

export type CertificateFormValues = z.infer<typeof certificateFormSchema>

// Testimonial form validation
export const testimonialFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  role: z.string().optional(),
  company: z.string().optional(),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  avatar_url: z.string().url().optional().or(z.literal('')),
  rating: z.number().min(1).max(5).optional().nullable(),
  is_featured: z.boolean().default(false),
  sort_order: z.number().default(0),
})

export type TestimonialFormValues = z.infer<typeof testimonialFormSchema>

// Helper function to generate slug from title
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}
