'use client'

import { useState, useEffect } from 'react'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Edit, Trash2, Loader2, Save } from 'lucide-react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { experienceFormSchema, type ExperienceFormValues } from '@/lib/validations'
import type { Experience } from '@/types/database'
import { format } from 'date-fns'

export default function AdminExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null)
  const [showDialog, setShowDialog] = useState(false)
  const [deleteExperienceId, setDeleteExperienceId] = useState<string | null>(null)

  const form = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceFormSchema) as Resolver<ExperienceFormValues>,
    defaultValues: {
      company: '',
      position: '',
      description: '',
      responsibilities: [],
      achievements: [],
      technologies: [],
      start_date: '',
      end_date: '',
      is_current: false,
      location: '',
      company_url: '',
      company_logo_url: '',
      sort_order: 0,
    },
  })

  async function fetchExperiences() {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('start_date', { ascending: false })

    if (error) {
      toast.error('Failed to fetch experiences')
      return
    }
    setExperiences(data || [])
    setIsLoading(false)
  }

  useEffect(() => {
    fetchExperiences()
  }, [])

  function openAddDialog() {
    form.reset({
      company: '',
      position: '',
      description: '',
      responsibilities: [],
      achievements: [],
      technologies: [],
      start_date: '',
      end_date: '',
      is_current: false,
      location: '',
      company_url: '',
      company_logo_url: '',
      sort_order: experiences.length,
    })
    setEditingExperience(null)
    setShowDialog(true)
  }

  function openEditDialog(experience: Experience) {
    form.reset({
      company: experience.company,
      position: experience.position,
      description: experience.description || '',
      responsibilities: experience.responsibilities || [],
      achievements: experience.achievements || [],
      technologies: experience.technologies || [],
      start_date: experience.start_date,
      end_date: experience.end_date || '',
      is_current: experience.is_current,
      location: experience.location || '',
      company_url: experience.company_url || '',
      company_logo_url: experience.company_logo_url || '',
      sort_order: experience.sort_order,
    })
    setEditingExperience(experience)
    setShowDialog(true)
  }

  async function onSubmit(data: ExperienceFormValues) {
    setIsSubmitting(true)
    try {
      const supabase = createClient()

      const experienceData = {
        ...data,
        end_date: data.is_current || !data.end_date ? null : data.end_date,
        description: data.description || null,
        location: data.location || null,
        company_url: data.company_url || null,
        company_logo_url: data.company_logo_url || null,
      }

      if (editingExperience) {
        const { error } = await supabase
          .from('experiences')
          // @ts-expect-error Supabase Update type vs form payload
          .update(experienceData)
          .eq('id', editingExperience.id)

        if (error) throw error
        toast.success('Experience updated successfully')
      } else {
        const { error } = await supabase
          .from('experiences')
          // @ts-expect-error Supabase Insert type vs form payload
          .insert(experienceData)

        if (error) throw error
        toast.success('Experience created successfully')
      }

      setShowDialog(false)
      fetchExperiences()
    } catch {
      toast.error('Failed to save experience')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDelete(id: string) {
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('experiences')
        .delete()
        .eq('id', id)

      if (error) throw error
      toast.success('Experience deleted successfully')
      setDeleteExperienceId(null)
      fetchExperiences()
    } catch {
      toast.error('Failed to delete experience')
    }
  }

  function formatDateRange(start: string, end: string | null, isCurrent: boolean) {
    const startDate = format(new Date(start), 'MMM yyyy')
    if (isCurrent) return `${startDate} - Present`
    if (end) return `${startDate} - ${format(new Date(end), 'MMM yyyy')}`
    return startDate
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Work Experience</h1>
          <p className="text-muted-foreground">Manage your work experience</p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Experience
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : experiences.length > 0 ? (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {experiences.map((experience) => (
                <TableRow key={experience.id}>
                  <TableCell className="font-medium">{experience.company}</TableCell>
                  <TableCell>{experience.position}</TableCell>
                  <TableCell>
                    {formatDateRange(experience.start_date, experience.end_date, experience.is_current)}
                  </TableCell>
                  <TableCell>{experience.location || '-'}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(experience)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteExperienceId(experience.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="text-center py-12 border rounded-lg">
          <p className="text-muted-foreground mb-4">No experiences yet</p>
          <Button onClick={openAddDialog}>
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Experience
          </Button>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingExperience ? 'Edit Experience' : 'Add Experience'}</DialogTitle>
            <DialogDescription>
              {editingExperience ? 'Update the experience details' : 'Add a new work experience'}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Company Name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Position</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Job Title" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea {...field} placeholder="Brief description..." rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="start_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="end_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>End Date</FormLabel>
                      <FormControl>
                        <Input 
                          type="date" 
                          {...field} 
                          disabled={form.watch('is_current')}
                        />
                      </FormControl>
                      <FormDescription>Leave empty if current</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="is_current"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                    <div className="space-y-0.5">
                      <FormLabel>Current Position</FormLabel>
                      <FormDescription>I currently work here</FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="City, Country" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company URL</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="https://..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="company_logo_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Logo URL</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="https://..." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="responsibilities"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Responsibilities</FormLabel>
                    <FormControl>
                      <Textarea
                        value={Array.isArray(field.value) ? field.value.join('\n') : ''}
                        onChange={(e) => field.onChange(e.target.value.split('\n').filter(Boolean))}
                        placeholder="One responsibility per line..."
                        rows={4}
                      />
                    </FormControl>
                    <FormDescription>One item per line</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="achievements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Achievements</FormLabel>
                    <FormControl>
                      <Textarea
                        value={Array.isArray(field.value) ? field.value.join('\n') : ''}
                        onChange={(e) => field.onChange(e.target.value.split('\n').filter(Boolean))}
                        placeholder="One achievement per line..."
                        rows={4}
                      />
                    </FormControl>
                    <FormDescription>One item per line</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="technologies"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Technologies</FormLabel>
                    <FormControl>
                      <Input
                        value={Array.isArray(field.value) ? field.value.join(', ') : ''}
                        onChange={(e) => field.onChange(e.target.value.split(',').map(t => t.trim()).filter(Boolean))}
                        placeholder="React, TypeScript, Node.js"
                      />
                    </FormControl>
                    <FormDescription>Comma-separated list</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sort_order"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sort Order</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setShowDialog(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save
                    </>
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteExperienceId} onOpenChange={() => setDeleteExperienceId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Experience</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this experience? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteExperienceId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteExperienceId && handleDelete(deleteExperienceId)}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
