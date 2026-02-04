-- Storage Policies for Certificates Bucket
-- Run this in your Supabase SQL Editor after creating the 'certificates' bucket

-- Enable RLS on storage.objects (if not already enabled)
-- Note: RLS is usually enabled by default for storage

-- Policy: Allow authenticated users to upload files to certificates bucket
CREATE POLICY "Authenticated users can upload certificates"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'certificates'
);

-- Policy: Allow authenticated users to update their own files
CREATE POLICY "Authenticated users can update certificates"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'certificates'
)
WITH CHECK (
  bucket_id = 'certificates'
);

-- Policy: Allow authenticated users to delete files
CREATE POLICY "Authenticated users can delete certificates"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'certificates'
);

-- Policy: Allow public to view files (for public bucket)
CREATE POLICY "Public can view certificates"
ON storage.objects
FOR SELECT
TO public
USING (
  bucket_id = 'certificates'
);
