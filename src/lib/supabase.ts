import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  available_date: string;
  stock_quantity: number;
  created_at: string;
}

export interface Booking {
  id?: string;
  product_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  quantity: number;
  booking_date?: string;
  status?: string;
  created_at?: string;
}
