import { z } from "zod";
import { ApiRouteError, handleError, ok } from "@/lib/api-response";
import { createAdminSession, verifyAdminCredentials } from "@/lib/admin/session";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const payload = loginSchema.parse(await request.json());
    if (!verifyAdminCredentials(payload.email, payload.password)) {
      throw new ApiRouteError(401, "UNAUTHORIZED", "Invalid admin email or password.");
    }
    await createAdminSession(payload.email);
    return ok({ authenticated: true });
  } catch (error) {
    return handleError(error);
  }
}
