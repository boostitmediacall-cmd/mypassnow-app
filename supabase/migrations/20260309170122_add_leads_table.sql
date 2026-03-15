/*
  # Add Leads Table for MyPassNow
  
  1. New Table
    - `leads`
      - Captures initial lead information from landing pages
      - Stores contact details before full application
      - Tracks which product the lead is interested in
      - Includes tracking fields for analytics
  
  2. Security
    - Enable RLS
    - Allow public inserts for lead capture
    - Restrict reads/updates to authenticated users only
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  product_code text NOT NULL,
  status text DEFAULT 'lead',
  ip_address text,
  user_agent text,
  language text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Leads can be created by anyone"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Leads can be viewed by authenticated users"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Leads can be updated by authenticated users"
  ON leads FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_product_code ON leads(product_code);
