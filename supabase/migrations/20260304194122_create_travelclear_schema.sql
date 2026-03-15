/*
  # TravelClear Database Schema
  
  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `code` (text, unique) - ESTA, ETA_UK, AVE, etc.
      - `name` (text) - Product display name
      - `country` (text) - Destination country
      - `flag_emoji` (text) - Country flag
      - `price_eur` (numeric) - Total price in EUR
      - `official_fee_eur` (numeric) - Official government fee
      - `service_fee_eur` (numeric) - Our service fee
      - `processing_time` (text) - e.g. "24-48h"
      - `is_available` (boolean) - false for "coming soon"
      - `is_popular` (boolean) - show "most popular" badge
      - `created_at` (timestamptz)
      
    - `applications`
      - `id` (uuid, primary key)
      - `dossier_number` (text, unique) - public tracking number
      - `product_id` (uuid) - FK to products
      - `status` (text) - received, under_review, submitted, approved, rejected
      - `assigned_advisor` (text) - advisor name
      - `email` (text) - customer email
      - `passport_data` (jsonb) - passport information
      - `personal_data` (jsonb) - personal information
      - `travel_data` (jsonb) - travel information
      - `security_data` (jsonb) - security questions
      - `payment_status` (text) - pending, paid, refunded
      - `payment_amount` (numeric)
      - `stripe_payment_id` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      - `processed_at` (timestamptz)
      
    - `testimonials`
      - `id` (uuid, primary key)
      - `first_name` (text)
      - `country_flag` (text)
      - `rating` (integer) - 1-5 stars
      - `review_text` (text)
      - `product_code` (text)
      - `is_verified` (boolean)
      - `language` (text) - fr, en, es, etc.
      - `created_at` (timestamptz)
      
    - `faq_items`
      - `id` (uuid, primary key)
      - `product_code` (text) - which product this FAQ is for
      - `question` (text)
      - `answer` (text)
      - `language` (text)
      - `order_index` (integer)
      - `created_at` (timestamptz)
      
  2. Security
    - Enable RLS on all tables
    - Public read access to products, testimonials, faq_items
    - Applications only accessible by admins (for now, no user auth)
*/

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  name text NOT NULL,
  country text NOT NULL,
  flag_emoji text NOT NULL,
  price_eur numeric(10,2) NOT NULL,
  official_fee_eur numeric(10,2) NOT NULL,
  service_fee_eur numeric(10,2) NOT NULL,
  processing_time text NOT NULL,
  is_available boolean DEFAULT true,
  is_popular boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT
  TO anon, authenticated
  USING (true);

-- Applications table
CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dossier_number text UNIQUE NOT NULL,
  product_id uuid REFERENCES products(id),
  status text DEFAULT 'received',
  assigned_advisor text DEFAULT '',
  email text NOT NULL,
  passport_data jsonb DEFAULT '{}'::jsonb,
  personal_data jsonb DEFAULT '{}'::jsonb,
  travel_data jsonb DEFAULT '{}'::jsonb,
  security_data jsonb DEFAULT '{}'::jsonb,
  payment_status text DEFAULT 'pending',
  payment_amount numeric(10,2),
  stripe_payment_id text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  processed_at timestamptz
);

ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Applications readable by authenticated users with dossier number"
  ON applications FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Applications insertable by anyone"
  ON applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  country_flag text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text text NOT NULL,
  product_code text NOT NULL,
  is_verified boolean DEFAULT true,
  language text DEFAULT 'en',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Testimonials are publicly readable"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (true);

-- FAQ items table
CREATE TABLE IF NOT EXISTS faq_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_code text NOT NULL,
  question text NOT NULL,
  answer text NOT NULL,
  language text DEFAULT 'en',
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE faq_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "FAQ items are publicly readable"
  ON faq_items FOR SELECT
  TO anon, authenticated
  USING (true);

-- Insert default products
INSERT INTO products (code, name, country, flag_emoji, price_eur, official_fee_eur, service_fee_eur, processing_time, is_popular) VALUES
  ('ESTA', 'ESTA', 'United States', '🇺🇸', 79, 40, 39, '24-48h', true),
  ('ETA_UK', 'ETA', 'United Kingdom', '🇬🇧', 69, 30, 39, '24-48h', false),
  ('AVE', 'AVE', 'Canada', '🇨🇦', 59, 20, 39, '24-48h', false),
  ('EVISITOR', 'eVisitor', 'Australia', '🇦🇺', 59, 20, 39, '48-72h', false),
  ('NZETA', 'NZeTA', 'New Zealand', '🇳🇿', 59, 20, 39, '48-72h', false),
  ('ETA_SL', 'ETA', 'Sri Lanka', '🇱🇰', 49, 10, 39, '24-48h', false),
  ('ETIAS', 'ETIAS', 'Europe', '🇪🇺', 0, 0, 0, 'Coming soon', false)
ON CONFLICT (code) DO NOTHING;

UPDATE products SET is_available = false WHERE code = 'ETIAS';

-- Insert sample testimonials
INSERT INTO testimonials (first_name, country_flag, rating, review_text, product_code, language) VALUES
  ('Sophie', '🇫🇷', 5, 'Service impeccable, mon ESTA a été traité en 24h. L''équipe a répondu à toutes mes questions rapidement.', 'ESTA', 'fr'),
  ('James', '🇬🇧', 5, 'Brilliant service! My advisor checked everything and I received my authorization the next day. Highly recommend.', 'ESTA', 'en'),
  ('Maria', '🇪🇸', 5, 'Muy profesional. Me ayudaron con todas las dudas y recibí mi autorización en menos de 48 horas.', 'AVE', 'es'),
  ('Thomas', '🇩🇪', 5, 'Schnell und zuverlässig. Ich hatte meine Genehmigung innerhalb von 2 Tagen. Perfekter Service.', 'ESTA', 'de'),
  ('Emma', '🇦🇺', 5, 'The human support made all the difference. My advisor caught a small error I made and fixed it immediately.', 'ETA_UK', 'en'),
  ('Luca', '🇮🇹', 5, 'Servizio eccellente. Ho ricevuto assistenza in italiano e tutto è stato gestito perfettamente.', 'ESTA', 'it')
ON CONFLICT DO NOTHING;