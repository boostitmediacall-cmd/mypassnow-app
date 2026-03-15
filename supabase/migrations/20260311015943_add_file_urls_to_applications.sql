/*
  # Add File URLs to Applications Table

  1. Changes
    - Add passport_photo_url column to store uploaded passport photo URL
    - Add selfie_photo_url column to store uploaded selfie photo URL
    - These columns will store the Supabase Storage public URLs

  2. Notes
    - Columns are nullable to allow gradual migration
    - URLs will be publicly accessible from Supabase Storage
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'passport_photo_url'
  ) THEN
    ALTER TABLE applications ADD COLUMN passport_photo_url text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applications' AND column_name = 'selfie_photo_url'
  ) THEN
    ALTER TABLE applications ADD COLUMN selfie_photo_url text;
  END IF;
END $$;
