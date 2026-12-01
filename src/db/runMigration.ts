import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { pool } from "../config/db";

async function runMigration(): Promise<void> {
  const migrationName = process.argv[2];

  if (!migrationName) {
    throw new Error("Migration filename is required. Example: npm run db:migrate -- 001_create_users.sql");
  }

  const migrationPath = path.join(__dirname, "migrations", migrationName);
  const sql = fs.readFileSync(migrationPath, "utf8");

  await pool.query(sql);
  console.log(`Migration applied: ${migrationName}`);
}

runMigration()
  .catch((error: unknown) => {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
