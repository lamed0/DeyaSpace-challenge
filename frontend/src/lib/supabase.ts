import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Used ONLY for Supabase Auth (login/logout). Recipes always go through the NestJS API.
// Only the public anon key belongs here, never the service-role key.
function creerClient(): SupabaseClient | null {
  if (!url || !anonKey) return null
  try {
    return createClient(url, anonKey)
  } catch {
    // Invalid settings: keep the site working (login is unavailable) instead of a blank page.
    console.error('Supabase: VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY invalide.')
    return null
  }
}

export const supabase = creerClient()
