import "server-only";

import crypto from "crypto";
import { cookies } from "next/headers";
import { adminPanelCredentials } from "@/lib/env";

const ADMIN_SESSION_COOKIE = "promptbazaar_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

type SessionPayload = {
  email: string;
  exp: number;
};

export type AdminSession = {
  id: null;
  email: string;
  full_name: string;
  role: "admin";
  access_status: "admin";
};

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  if (leftBuffer.length !== rightBuffer.length) return false;
  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function encodePayload(payload: SessionPayload) {
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
}

function decodePayload(value: string): SessionPayload | null {
  try {
    const payload = JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as Partial<SessionPayload>;
    if (typeof payload.email !== "string" || typeof payload.exp !== "number") return null;
    return { email: normalizeEmail(payload.email), exp: payload.exp };
  } catch {
    return null;
  }
}

function signature(payload: string) {
  const { password } = adminPanelCredentials();
  return crypto.createHmac("sha256", password).update(payload).digest("base64url");
}

function sessionValue(email: string) {
  const payload = encodePayload({
    email: normalizeEmail(email),
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  });
  return `${payload}.${signature(payload)}`;
}

function cookieOptions() {
  return {
    httpOnly: true,
    maxAge: SESSION_MAX_AGE_SECONDS,
    path: "/",
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
  };
}

export function verifyAdminCredentials(email: string, password: string) {
  const credentials = adminPanelCredentials();
  return safeEqual(normalizeEmail(email), credentials.email) && safeEqual(password, credentials.password);
}

export async function createAdminSession(email: string) {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, sessionValue(email), cookieOptions());
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;

  const [payloadPart, providedSignature] = token.split(".");
  if (!payloadPart || !providedSignature) return null;

  const payload = decodePayload(payloadPart);
  if (!payload || payload.exp <= Date.now()) return null;

  const credentials = adminPanelCredentials();
  if (payload.email !== credentials.email) return null;
  if (!safeEqual(providedSignature, signature(payloadPart))) return null;

  return {
    id: null,
    email: credentials.email,
    full_name: "PromptBazaar Admin",
    role: "admin",
    access_status: "admin",
  };
}
