import { createClient } from '@supabase/supabase-js';
import { Database } from './database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

// Get the current URL for the redirect
const getRedirectTo = () => {
  if (typeof window === 'undefined') return '';
  
  // Get the base URL without any path or query parameters
  const baseUrl = window.location.origin;
  return `${baseUrl}/auth/callback`;
};

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce',
    redirectTo: getRedirectTo()
  },
  db: {
    schema: 'public'
  }
});