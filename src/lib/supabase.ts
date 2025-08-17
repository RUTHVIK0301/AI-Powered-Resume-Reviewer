import { createClient } from '@supabase/supabase-js'

// IMPORTANT:
// 1. Create a new project on Supabase.
// 2. Go to the "API" settings and find your Project URL and anon key.
// 3. Create a new .env.local file in the root of your project.
// 4. Add the following lines to your .env.local file:
//    NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
//    NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
// 5. Restart your development server.

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
