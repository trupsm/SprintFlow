import { currentUser } from "@clerk/nextjs/server"
import { createClient } from "@supabase/supabase-js"

// Server-side Supabase client (DB only)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // 🔒 server-only
)

export const checkUser = async () => {
  const user = await currentUser()

  if (!user) {
    return null
  }

  try {
    // 1️⃣ Check if user already exists
    const { data: existingUser, error } = await supabase
      .from("users")
      .select("*")
      .eq("clerk_user_id", user.id)
      .single()

    if (existingUser) {
      return existingUser
    }

    // 2️⃣ Create user if not exists
    const { data: newUser, error: insertError } = await supabase
      .from("users")
      .insert({
        clerk_user_id: user.id,
        name: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
        image_url: user.imageUrl,
        email: user.emailAddresses[0].emailAddress,
      })
      .select()
      .single()

    if (insertError) throw insertError

    return newUser
  } catch (error) {
    console.error("checkUser error:", error)
    return null
  }
}
