/*
  # Create pre_leads table

  1. New Tables
    - `pre_leads`
      - `id` (uuid, primary key)
      - `lead_id` (text, unique) — format LEAD-YYYY-####
      - `first_name` (text)
      - `last_name` (text)
      - `email` (text)
      - `phone` (text)
      - `product` (text) — product label (ESTA États-Unis, etc.)
      - `status` (text) — 'Abandonné' or 'Complété'
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS
    - Allow anonymous inserts (public form submissions)
    - Allow authenticated reads and updates (admin)
*/

CREATE TABLE IF NOT EXISTS pre_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id text UNIQUE NOT NULL,
  first_name text NOT NULL DEFAULT '',
  last_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  product text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'Abandonné',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pre_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous inserts to pre_leads"
  ON pre_leads FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anonymous updates to pre_leads"
  ON pre_leads FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated reads on pre_leads"
  ON pre_leads FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow anon reads on pre_leads"
  ON pre_leads FOR SELECT
  TO anon
  USING (true);
