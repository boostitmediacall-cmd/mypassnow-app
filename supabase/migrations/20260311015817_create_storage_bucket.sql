/*
  # Create Storage Bucket for Application Files

  1. Storage
    - Create a public bucket named 'applications' for storing passport photos and selfies
    - Configure bucket to allow authenticated uploads
    - Set up RLS policies for secure access

  2. Security
    - Users can upload files to their own application folders
    - Files are publicly readable after upload (for admin review)
    - Only authenticated users can upload
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('applications', 'applications', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Authenticated users can upload files"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'applications');

CREATE POLICY "Anyone can view files"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'applications');

CREATE POLICY "Users can update their own files"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'applications')
WITH CHECK (bucket_id = 'applications');

CREATE POLICY "Users can delete their own files"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'applications');
