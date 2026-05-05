import { NextResponse } from "next/server";
import { clearAdminSession } from "@/lib/admin/session";
import { ok } from "@/lib/api-response";

export async function GET(request: Request) {
  await clearAdminSession();
  return NextResponse.redirect(new URL("/admin-login", request.url));
}

export async function POST() {
  await clearAdminSession();
  return ok({ authenticated: false });
}
