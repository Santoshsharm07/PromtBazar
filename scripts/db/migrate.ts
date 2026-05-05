import fs from "fs";
import path from "path";
import { Client } from "pg";
import { loadEnvConfig } from "@next/env";
import { isPlaceholder } from "../../src/lib/env";

loadEnvConfig(process.cwd());

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (isPlaceholder(databaseUrl)) {
    throw new Error("DATABASE_URL is missing or still contains a placeholder. Paste the real Supabase DB password first.");
  }

  const migrationsDir = path.join(process.cwd(), "supabase", "migrations");
  const files = fs.readdirSync(migrationsDir).filter((file) => file.endsWith(".sql")).sort();
  const client = new Client({ connectionString: databaseUrl, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    for (const file of files) {
      const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
      console.log(`Running migration ${file}`);
      await client.query(sql);
    }
    console.log("Migrations complete.");
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
