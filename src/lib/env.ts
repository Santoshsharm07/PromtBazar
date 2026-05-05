const requiredServerEnv = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
] as const;

const placeholderPatterns = [
  "PASTE_",
  "YOUR-",
  "[YOUR-",
  "your-",
  "rzp_test_xxxxx",
] as const;

export function isPlaceholder(value: string | undefined) {
  if (!value) return true;
  return placeholderPatterns.some((pattern) => value.includes(pattern));
}

export function getEnv(name: string) {
  const value = process.env[name];
  if (!value || isPlaceholder(value)) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export function assertServerEnv() {
  for (const key of requiredServerEnv) {
    getEnv(key);
  }
}

export function validateProductionEnv() {
  const missing = [
    ...requiredServerEnv,
    "ADMIN_PANEL_EMAIL",
    "ADMIN_PANEL_PASSWORD",
    "RAZORPAY_KEY_ID",
    "RAZORPAY_KEY_SECRET",
    "RAZORPAY_WEBHOOK_SECRET",
    "NEXT_PUBLIC_RAZORPAY_KEY_ID",
  ].filter((key) => !process.env[key]);
  if (missing.length) {
    throw new Error(`Missing production environment variables: ${missing.join(", ")}`);
  }
}

export function adminEmails() {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function adminPanelEmail() {
  return (process.env.ADMIN_PANEL_EMAIL ?? adminEmails()[0] ?? "").trim().toLowerCase();
}

export function adminPanelCredentials() {
  const email = adminPanelEmail();
  const password = process.env.ADMIN_PANEL_PASSWORD ?? "";
  if (!email || isPlaceholder(email)) {
    throw new Error("Missing environment variable: ADMIN_PANEL_EMAIL");
  }
  if (!password || isPlaceholder(password)) {
    throw new Error("Missing environment variable: ADMIN_PANEL_PASSWORD");
  }
  return { email, password };
}

export function assertAdminPanelEnv() {
  adminPanelCredentials();
}
