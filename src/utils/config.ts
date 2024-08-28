import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.supabase_project_url || ''//'https://mxlforyqwytpxdqsujqd.supabase.co'
const supabaseKey = process.env.SUPABASE_KEY || ''
export const supabasePublicBucket = process.env.SUPABASE_PUBLIC_BUCKET || ''

const supabase_project_url = 'https://mxlforyqwytpxdqsujqd.supabase.co'
const supabase_public_api_key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14bGZvcnlxd3l0cHhkcXN1anFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjQwODY3MjYsImV4cCI6MjAzOTY2MjcyNn0.rIEpFrTWybN7sPPqxv4OQihPQ2yhFdNKUu1rbMSapoQ'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14bGZvcnlxd3l0cHhkcXN1anFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjQwODY3MjYsImV4cCI6MjAzOTY2MjcyNn0.rIEpFrTWybN7sPPqxv4OQihPQ2yhFdNKUu1rbMSapoQ'
const SUPABASE_PUBLIC_BUCKET = 'public_bucket'
const db_password = '95abir3323@'
export const storage_base_path = process.env.STORAGE_BASE_PATH || 'https://mxlforyqwytpxdqsujqd.supabase.co/storage/v1/object/public/'


export const supabase = createClient(supabase_project_url, supabase_public_api_key)