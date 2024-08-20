import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.supabase_project_url || ''//'https://mxlforyqwytpxdqsujqd.supabase.co'
const supabaseKey = process.env.SUPABASE_KEY || ''
export const supabase = createClient(supabaseUrl, supabaseKey)