import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    "Missing Supabase environment variables. Make sure your .env.local file is configured!"
  );
}

// Create a single instance of the Supabase client to use across our app
export const supabase = createClient(supabaseUrl, supabaseAnonKey);