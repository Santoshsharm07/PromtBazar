import { loadEnvConfig } from "@next/env";
import { isPlaceholder } from "../../src/lib/env";

loadEnvConfig(process.cwd());

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
const databaseUrl = process.env.DATABASE_URL;

function status(name: string, value: string | undefined, secret = false) {
  const ok = !isPlaceholder(value);
  console.log(`${ok ? "OK" : "MISSING"} ${name}${ok && !secret ? `=${value}` : ""}`);
  return ok;
}

async function main() {
  const envOk = [
    status("NEXT_PUBLIC_SUPABASE_URL", url),
    status("NEXT_PUBLIC_SUPABASE_ANON_KEY", anon, true),
    status("SUPABASE_SERVICE_ROLE_KEY", service, true),
    status("DATABASE_URL", databaseUrl, true),
  ];

  if (!url || !anon || isPlaceholder(url) || isPlaceholder(anon)) {
    process.exitCode = 1;
    return;
  }

  const restUrl = `${url.replace(/\/$/, "")}/rest/v1/categories?select=id&limit=1`;
  const anonResponse = await fetch(restUrl, {
    headers: {
      apikey: anon,
      Authorization: `Bearer ${anon}`,
    },
  });
  if (!anonResponse.ok) {
    console.error(`ANON REST CHECK FAILED: ${anonResponse.status} ${await anonResponse.text()}`);
    process.exitCode = 1;
  } else {
    console.log("OK Supabase anon REST check");
  }

  if (service && !isPlaceholder(service)) {
    const serviceResponse = await fetch(`${url.replace(/\/$/, "")}/rest/v1/profiles?select=id&limit=1`, {
      headers: {
        apikey: service,
        Authorization: `Bearer ${service}`,
      },
    });
    if (!serviceResponse.ok) {
      console.error(`SERVICE ROLE CHECK FAILED: ${serviceResponse.status} ${await serviceResponse.text()}`);
      process.exitCode = 1;
    } else {
      console.log("OK Supabase service role check");
    }
  }

  if (databaseUrl && !isPlaceholder(databaseUrl)) {
    const { Client } = await import("pg");
    const db = new Client({ connectionString: databaseUrl, ssl: { rejectUnauthorized: false } });
    try {
      await db.connect();
      await db.query("select 1");
      console.log("OK Postgres direct connection");
    } catch (error) {
      console.error(`POSTGRES CHECK FAILED: ${error instanceof Error ? error.message : String(error)}`);
      process.exitCode = 1;
    } finally {
      await db.end().catch(() => undefined);
    }
  }

  if (envOk.some((ok) => !ok)) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
