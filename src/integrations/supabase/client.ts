// Credenciais do projeto Supabase CRM Odontonova (tavdvxqbnlyzjgtguhhe)
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://tavdvxqbnlyzjgtguhhe.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRhdmR2eHFibmx5empndGd1aGhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxNjA5NzIsImV4cCI6MjA4ODczNjk3Mn0.TLEdmDAceyZ1nnqFb-QDmYwQQeA_U3P9ujcZHTRoPRA";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});