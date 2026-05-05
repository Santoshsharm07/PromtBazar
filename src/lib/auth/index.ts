import { ApiRouteError } from "@/lib/api-response";
import { getAdminSession } from "@/lib/admin/session";
import { adminEmails } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AppRole = "user" | "admin" | "editor";
export type AppProfile = {
  id: string | null;
  email?: string | null;
  full_name?: string | null;
  phone?: string | null;
  avatar_url?: string | null;
  role: AppRole;
  access_status?: string | null;
};

export async function getCurrentUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) return null;
  return data.user;
}

export async function getCurrentProfile(): Promise<AppProfile | null> {
  const user = await getCurrentUser();
  if (!user) return null;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  if (error || !data) {
    const email = user.email?.toLowerCase() ?? "";
    return {
      id: user.id,
      email,
      full_name: user.user_metadata?.full_name ?? null,
      phone: user.phone ?? null,
      avatar_url: user.user_metadata?.avatar_url ?? null,
      role: adminEmails().includes(email) ? "admin" : "user",
      access_status: "free",
    };
  }
  return data as AppProfile;
}

export async function getCurrentAdminProfile(): Promise<AppProfile | null> {
  return getAdminSession();
}

export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) throw new ApiRouteError(401, "UNAUTHORIZED", "Authentication required.");
  return user;
}

export async function requireAdmin() {
  const profile = await getCurrentAdminProfile();
  if (!profile) throw new ApiRouteError(401, "UNAUTHORIZED", "Authentication required.");
  if (profile.role !== "admin") throw new ApiRouteError(403, "FORBIDDEN", "Admin access required.");
  return profile;
}

export async function requireEditorOrAdmin() {
  const profile = await getCurrentAdminProfile();
  if (!profile) throw new ApiRouteError(401, "UNAUTHORIZED", "Authentication required.");
  if (!["admin", "editor"].includes(profile.role)) {
    throw new ApiRouteError(403, "FORBIDDEN", "Editor or admin access required.");
  }
  return profile;
}
