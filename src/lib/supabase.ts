import { createClient } from '@supabase/supabase-js'

// Both values come from Supabase: Project Settings > API. The anon key is
// meant to be public; the database rules in supabase/migrations/ decide what
// it can do. When either is missing, the site falls back to the sample
// articles in src/data/site.ts and the admin page explains how to connect.
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabase = url && anonKey ? createClient(url, anonKey) : null
