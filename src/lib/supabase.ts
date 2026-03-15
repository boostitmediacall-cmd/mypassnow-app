import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Product {
  id: string;
  code: string;
  name: string;
  country: string;
  flag_emoji: string;
  price_eur: number;
  official_fee_eur: number;
  service_fee_eur: number;
  processing_time: string;
  is_available: boolean;
  is_popular: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  first_name: string;
  country_flag: string;
  rating: number;
  review_text: string;
  product_code: string;
  is_verified: boolean;
  language: string;
  created_at: string;
}

export interface Application {
  id: string;
  dossier_number: string;
  product_id: string;
  status: 'received' | 'under_review' | 'submitted' | 'approved' | 'rejected';
  assigned_advisor: string;
  email: string;
  passport_data: any;
  personal_data: any;
  travel_data: any;
  security_data: any;
  payment_status: 'pending' | 'paid' | 'refunded';
  payment_amount: number;
  stripe_payment_id: string;
  created_at: string;
  updated_at: string;
  processed_at?: string;
}
