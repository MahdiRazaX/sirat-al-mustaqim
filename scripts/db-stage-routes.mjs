import {readTransmission} from "../apps/web/lib/verse-study.ts";
import { readFile } from "node:fs/promises";
import pg from "pg";
import { migrateDatabase } from "./db-migrate.mjs";

const url = new URL(process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL);
if (url.hostname.endsWith(".neon.tech")) url.searchParams.set("sslmode","verify-full");
const db = new pg.Client({connectionString:url.href});
try {
  const rows = JSON.parse(await readFile(process.argv[2],"utf8"));
  if (!Array.isArray(rows) || !rows.length) throw new Error();
  await db.connect();
  await migrateDatabase(db);
  await db.query("BEGIN");
  let added=0;
  await db.query("SET LOCAL ROLE sirat_owner");
  for (const [id, raw] of rows) {
    const data = JSON.stringify(readTransmission(raw));
    const result = await db.query(`UPDATE sirat_sources.report_references
      SET transmission_routes=$2::jsonb WHERE id=$1 AND transmission_routes IS NULL`, [id,data]);
    if (!result.rowCount && !(await db.query(`SELECT 1 FROM sirat_sources.report_references
      WHERE id=$1 AND transmission_routes=$2::jsonb`, [id,data])).rowCount)
      throw new Error("Unknown reference or conflicting draft");
    added+=result.rowCount;
  }
  await db.query("COMMIT");
  console.log({added,unchanged:rows.length-added});
} catch(error) {
  console.error("Route staging failed",error.code || error.name);
  process.exitCode=1;
} finally { await db.end(); }
