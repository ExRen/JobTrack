import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { whitelist } from "./lib/db/schema";
import "dotenv/config";

async function seed() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql);

  console.log("Seeding whitelist...");

  await db.insert(whitelist).values([
    {
      email: "bimaarydinata01@gmail.com",
      addedBy: "system",
    },
  ]).onConflictDoNothing();

  console.log("✓ Whitelist seeded successfully");
  process.exit(0);
}

seed().catch(console.error);
