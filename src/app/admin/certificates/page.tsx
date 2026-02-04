'use client'

import { useState, useEffect } from 'react'
import { useForm, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Image from 'next/image'
import { Plus, Edit, Trash2, Loader2, Save, Award, Eye } from 'lucide-react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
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
import { certificateFormSchema, type CertificateFormValues } from '@/lib/validations'
import type { Certificate } from '@/types/database'
import { format } from 'date-fns'

export default function AdminCertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingCertificate, setEditingCertificate] = useState<Certificate | null>(null)
  const [showDialog, setShowDialog] = useState(false)
  const [deleteCertificateId, setDeleteCertificateId] = useState<string | null>(null)
  const [uploadingCertificateImage, setUploadingCertificateImage] = useState(false)
  const [uploadingIssuerLogo, setUploadingIssuerLogo] = useState(false)

  const form = useForm<CertificateFormValues>({
    resolver: zodResolver(certificateFormSchema) as Resolver<CertificateFormValues>,
    defaultValues: {
      title: '',
      issuer: '',
      description: '',
      issue_date: '',
      expiry_date: '',
      credential_id: '',
      credential_url: '',
      certificate_image_url: '',
      issuer_logo_url: '',
      display_mode: 'cover',
      rotation: 0,
      sort_order: 0,
    },
  })

  async function fetchCertificates() {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('certificates')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('issue_date', { ascending: false })

    if (error) {
      toast.error('Failed to fetch certificates')
      return
    }
    setCertificates(data || [])
    setIsLoading(false)
  }

  useEffect(() => {
    fetchCertificates()
  }, [])

  function openAddDialog() {
    form.reset({
      title: '',
      issuer: '',
      description: '',
      issue_date: '',
      expiry_date: '',
      credential_id: '',
      credential_url: '',
      certificate_image_url: '',
      issuer_logo_url: '',
      display_mode: 'cover',
      rotation: 0,
      sort_order: certificates.length,
    })
    setEditingCertificate(null)
    setShowDialog(true)
  }

  function openEditDialog(certificate: Certificate) {
    form.reset({
      title: certificate.title,
      issuer: certificate.issuer,
      description: certificate.description || '',
      issue_date: certificate.issue_date || '',
      expiry_date: certificate.expiry_date || '',
      credential_id: certificate.credential_id || '',
      credential_url: certificate.credential_url || '',
      certificate_image_url: certificate.certificate_image_url || '',
      issuer_logo_url: certificate.issuer_logo_url || '',
      display_mode: (certificate.display_mode as 'contain' | 'cover') || 'contain',
      rotation: certificate.rotation ?? 0,
      sort_order: certificate.sort_order,
    })
    setEditingCertificate(certificate)
    setShowDialog(true)
  }

  async function onSubmit(data: CertificateFormValues) {
    setIsSubmitting(true)
    try {
      const supabase = createClient()

      const certificateData = {
        ...data,
        description: data.description || null,
        issue_date: data.issue_date || null,
        expiry_date: data.expiry_date || null,
        credential_id: data.credential_id || null,
        credential_url: data.credential_url || null,
        certificate_image_url: data.certificate_image_url || null,
        issuer_logo_url: data.issuer_logo_url || null,
        display_mode: data.display_mode || 'contain',
        rotation: data.rotation ?? 0,
      }

      if (editingCertificate) {
        const { error } = await supabase
          .from('certificates')
          // @ts-expect-error Supabase Update type vs form payload
          .update(certificateData)
          .eq('id', editingCertificate.id)

        if (error) throw error
        toast.success('Certificate updated successfully')
      } else {
        const { error } = await supabase
          .from('certificates')
          // @ts-expect-error Supabase Insert type vs form payload
          .insert(certificateData)

        if (error) throw error
        toast.success('Certificate created successfully')
      }

      setShowDialog(false)
      fetchCertificates()
    } catch {
      toast.error('Failed to save certificate')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleCertificateImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploadingCertificateImage(true)
      const supabase = createClient()
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`
      const filePath = fileName

      const { error: uploadError } = await supabase.storage
        .from('certificates')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        })

      if (uploadError) {
        console.error('Upload error:', uploadError)
        throw new Error(uploadError.message || 'Failed to upload image')
      }

      const { data } = supabase.storage.from('certificates').getPublicUrl(filePath)
      if (data?.publicUrl) {
        form.setValue('certificate_image_url', data.publicUrl, { shouldDirty: true })
        toast.success('Uploaded certificate image')
      }
    } catch (error) {
      console.error('Upload error:', error)
      toast.error(
        error instanceof Error 
          ? `Failed to upload: ${error.message}` 
          : 'Failed to upload certificate image'
      )
    } finally {
      setUploadingCertificateImage(false)
    }
  }

  async function handleIssuerLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploadingIssuerLogo(true)
      const supabase = createClient()
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`
      const filePath = `logos/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('certificates')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        })

      if (uploadError) {
        console.error('Upload error:', uploadError)
        throw new Error(uploadError.message || 'Failed to upload logo')
      }

      const { data } = supabase.storage.from('certificates').getPublicUrl(filePath)
      if (data?.publicUrl) {
        form.setValue('issuer_logo_url', data.publicUrl, { shouldDirty: true })
        toast.success('Uploaded issuer logo')
      }
    } catch (error) {
      console.error('Upload error:', error)
      toast.error(
        error instanceof Error 
          ? `Failed to upload: ${error.message}` 
          : 'Failed to upload issuer logo'
      )
    } finally {
      setUploadingIssuerLogo(false)
    }
  }

  async function handleDelete(id: string) {
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('certificates')
        .delete()
        .eq('id', id)

      if (error) throw error
      toast.success('Certificate deleted successfully')
      setDeleteCertificateId(null)
      fetchCertificates()
    } catch {
      toast.error('Failed to delete certificate')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Certificates</h1>
          <p className="text-muted-foreground">Manage your certificates and certifications</p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Certificate
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : certificates.length > 0 ? (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Issuer</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Credential ID</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {certificates.map((certificate) => (
                <TableRow key={certificate.id}>
                  <TableCell className="font-medium">{certificate.title}</TableCell>
                  <TableCell>{certificate.issuer}</TableCell>
                  <TableCell>
                    {certificate.issue_date 
                      ? format(new Date(certificate.issue_date), 'MMM d, yyyy')
                      : '-'
                    }
                  </TableCell>
                  <TableCell>{certificate.credential_id || '-'}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(certificate)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteCertificateId(certificate.id)}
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
          <Award className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4">No certificates yet</p>
          <Button onClick={openAddDialog}>
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Certificate
          </Button>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingCertificate ? 'Edit Certificate' : 'Add Certificate'}</DialogTitle>
            <DialogDescription>
              {editingCertificate ? 'Update the certificate details' : 'Add a new certificate'}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Certificate Name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="issuer"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Issuer</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Issuing Organization" />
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
                  name="issue_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Issue Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="expiry_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Expiry Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormDescription>Leave empty if no expiry</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="credential_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Credential ID</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Certificate ID" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="credential_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Credential URL</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="https://..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="certificate_image_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Certificate Image</FormLabel>
                      <FormControl>
                        <div className="space-y-2">
                          <Input {...field} placeholder="https://..." />
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={handleCertificateImageUpload}
                            disabled={uploadingCertificateImage}
                          />
                        </div>
                      </FormControl>
                      <FormDescription>
                        ใส่ URL หรืออัปโหลดไฟล์รูปภาพ (เก็บใน Supabase Storage bucket &quot;certificates&quot;)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="issuer_logo_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Issuer Logo</FormLabel>
                      <FormControl>
                        <div className="space-y-2">
                          <Input {...field} placeholder="https://..." />
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={handleIssuerLogoUpload}
                            disabled={uploadingIssuerLogo}
                          />
                        </div>
                      </FormControl>
                      <FormDescription>โลโก้ของหน่วยงานที่ออกใบเซอร์ (ไม่บังคับ)</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="display_mode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image Fit</FormLabel>
                      <FormControl>
                        <select
                          className="border bg-background px-3 py-2 rounded-md text-sm"
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value as 'contain' | 'cover')}
                        >
                          <option value="contain">มีขอบด้านข้าง (เห็นภาพเต็ม)</option>
                          <option value="cover">ครอบเต็มกรอบ (ตัดขอบบางส่วน)</option>
                        </select>
                      </FormControl>
                      <FormDescription>รูปแบบการวางภาพในกรอบแนวตั้ง</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="rotation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rotation (องศา)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                          min={-180}
                          max={180}
                        />
                      </FormControl>
                      <FormDescription>หมุนรูปตามเข็มนาฬิกา เช่น 90, 180, -90</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Live Preview */}
              {form.watch('certificate_image_url') && (
                <>
                  <Separator />
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Eye className="h-4 w-4" />
                        Live Preview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative aspect-video min-h-[260px] overflow-hidden bg-muted rounded-lg border">
                        <Image
                          src={form.watch('certificate_image_url') || '/next.svg'}
                          alt="Preview"
                          fill
                          sizes="400px"
                          className={
                            form.watch('display_mode') === 'cover'
                              ? 'object-cover'
                              : 'object-contain'
                          }
                          style={{
                            transform: form.watch('rotation')
                              ? `rotate(${form.watch('rotation')}deg)`
                              : undefined,
                          }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2 text-center">
                        ตัวอย่างการแสดงผลบนหน้าบ้าน (กรอบแนวนอนตลอดเวลา)
                      </p>
                    </CardContent>
                  </Card>
                </>
              )}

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
      <Dialog open={!!deleteCertificateId} onOpenChange={() => setDeleteCertificateId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Certificate</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this certificate? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteCertificateId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteCertificateId && handleDelete(deleteCertificateId)}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
