import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  // Create a Supabase client on the browser with project credentials
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  )
}
