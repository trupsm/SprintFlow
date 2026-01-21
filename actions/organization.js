"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase (Use your existing server client if you have one)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function getOrganization(slug) {
  // 1. Await auth() to get the current session
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  // 2. Use Supabase to find the user (Replacing the broken 'db.user' call)
  const { data: user, error: userError } = await supabase
    .from("users")
    .select("*")
    .eq("clerk_user_id", userId)
    .single();

  if (userError || !user) {
    throw new Error("User not found in database");
  }

  // 3. Initialize Clerk client and fetch organization
  const client = await clerkClient();
  const organization = await client.organizations.getOrganization({ slug });

  if (!organization) return null;

  // 4. Fetch memberships to verify the user belongs to this org
  const { data: memberships } = await client.organizations.getOrganizationMembershipList({
    organizationId: organization.id,
  });

  const isMember = memberships.some(
    (m) => m.publicUserData.userId === userId
  );

  return isMember ? organization : null;
}