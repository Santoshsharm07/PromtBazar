import { handleError, ok } from "@/lib/api-response";
import { getCurrentProfile, requireAuth } from "@/lib/auth";

export async function GET() {
  try {
    await requireAuth();
    const profile = await getCurrentProfile();
    return ok(profile);
  } catch (error) {
    return handleError(error);
  }
}
