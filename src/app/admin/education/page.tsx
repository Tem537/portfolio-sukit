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
import { educationFormSchema, type EducationFormValues } from '@/lib/validations'
import type { Education } from '@/types/database'
import { format } from 'date-fns'

export default function AdminEducationPage() {
  const [educations, setEducations] = useState<Education[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingEducation, setEditingEducation] = useState<Education | null>(null)
  const [showDialog, setShowDialog] = useState(false)
  const [deleteEducationId, setDeleteEducationId] = useState<string | null>(null)

  const form = useForm<EducationFormValues>({
    resolver: zodResolver(educationFormSchema) as Resolver<EducationFormValues>,
    defaultValues: {
      institution: '',
      degree: '',
      field_of_study: '',
      description: '',
      courses: [],
      achievements: [],
      start_date: '',
      end_date: '',
      is_current: false,
      location: '',
      gpa: '',
      institution_url: '',
      institution_logo_url: '',
      sort_order: 0,
    },
  })

  async function fetchEducations() {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('educations')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('start_date', { ascending: false })

    if (error) {
      toast.error('Failed to fetch educations')
      return
    }
    setEducations(data || [])
    setIsLoading(false)
  }

  useEffect(() => {
    fetchEducations()
  }, [])

  function openAddDialog() {
    form.reset({
      institution: '',
      degree: '',
      field_of_study: '',
      description: '',
      courses: [],
      achievements: [],
      start_date: '',
      end_date: '',
      is_current: false,
      location: '',
      gpa: '',
      institution_url: '',
      institution_logo_url: '',
      sort_order: educations.length,
    })
    setEditingEducation(null)
    setShowDialog(true)
  }

  function openEditDialog(education: Education) {
    form.reset({
      institution: education.institution,
      degree: education.degree,
      field_of_study: education.field_of_study || '',
      description: education.description || '',
      courses: education.courses || [],
      achievements: education.achievements || [],
      start_date: education.start_date,
      end_date: education.end_date || '',
      is_current: education.is_current,
      location: education.location || '',
      gpa: education.gpa || '',
      institution_url: education.institution_url || '',
      institution_logo_url: education.institution_logo_url || '',
      sort_order: education.sort_order,
    })
    setEditingEducation(education)
    setShowDialog(true)
  }

  async function onSubmit(data: EducationFormValues) {
    setIsSubmitting(true)
    try {
      const supabase = createClient()

      const educationData = {
        ...data,
        end_date: data.is_current || !data.end_date ? null : data.end_date,
        description: data.description || null,
        field_of_study: data.field_of_study || null,
        location: data.location || null,
        gpa: data.gpa || null,
        institution_url: data.institution_url || null,
        institution_logo_url: data.institution_logo_url || null,
      }

      if (editingEducation) {
        const { error } = await supabase
          .from('educations')
          // @ts-expect-error Supabase Update type vs form payload
          .update(educationData)
          .eq('id', editingEducation.id)

        if (error) throw error
        toast.success('Education updated successfully')
      } else {
        const { error } = await supabase
          .from('educations')
          // @ts-expect-error Supabase Insert type vs form payload
          .insert(educationData)

        if (error) throw error
        toast.success('Education created successfully')
      }

      setShowDialog(false)
      fetchEducations()
    } catch {
      toast.error('Failed to save education')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDelete(id: string) {
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('educations')
        .delete()
        .eq('id', id)

      if (error) throw error
      toast.success('Education deleted successfully')
      setDeleteEducationId(null)
      fetchEducations()
    } catch {
      toast.error('Failed to delete education')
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
          <h1 className="text-3xl font-bold">Education</h1>
          <p className="text-muted-foreground">Manage your education history</p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Education
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : educations.length > 0 ? (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Institution</TableHead>
                <TableHead>Degree</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>GPA</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {educations.map((education) => (
                <TableRow key={education.id}>
                  <TableCell className="font-medium">{education.institution}</TableCell>
                  <TableCell>{education.degree}</TableCell>
                  <TableCell>
                    {formatDateRange(education.start_date, education.end_date, education.is_current)}
                  </TableCell>
                  <TableCell>{education.gpa || '-'}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(education)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteEducationId(education.id)}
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
          <p className="text-muted-foreground mb-4">No education records yet</p>
          <Button onClick={openAddDialog}>
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Education
          </Button>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingEducation ? 'Edit Education' : 'Add Education'}</DialogTitle>
            <DialogDescription>
              {editingEducation ? 'Update the education details' : 'Add a new education record'}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="institution"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Institution</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="University Name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="degree"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Degree</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Bachelor's, Master's, etc." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="field_of_study"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Field of Study</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Computer Science, etc." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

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
                      <FormLabel>Currently Studying</FormLabel>
                      <FormDescription>I am currently studying here</FormDescription>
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
                  name="gpa"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>GPA</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="3.51 / 4.00" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="institution_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Institution URL</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="https://..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="institution_logo_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Institution Logo URL</FormLabel>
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
                name="courses"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Courses</FormLabel>
                    <FormControl>
                      <Textarea
                        value={Array.isArray(field.value) ? field.value.join('\n') : ''}
                        onChange={(e) => field.onChange(e.target.value.split('\n').filter(Boolean))}
                        placeholder="One course per line..."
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
      <Dialog open={!!deleteEducationId} onOpenChange={() => setDeleteEducationId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Education</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this education record? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteEducationId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteEducationId && handleDelete(deleteEducationId)}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
