import { createClient } from '@supabase/supabase-js'

// 1. Go to your Supabase Dashboard -> Project Settings -> API
// 2. Paste the "Project URL" inside the first quotes
const supabaseUrl = 'https://jgpgslvfujthhwfuldub.supabase.co'

// 3. Paste the "anon public" key inside the second quotes
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpncGdzbHZmdWp0aGh3ZnVsZHViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA0MTA4MjUsImV4cCI6MjA4NTk4NjgyNX0._Jb2g_vKxBfvKMSs_c6TwCuEKK7Z2JaQlHBem8WM8yU'

export const supabase = createClient(supabaseUrl, supabaseKey)