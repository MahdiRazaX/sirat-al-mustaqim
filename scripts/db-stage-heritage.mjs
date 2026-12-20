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
  for (const row of rows) {
    if (!Array.isArray(row) || row.length!==10 || row.slice(0,9).some(v=>typeof v!=="string" || !v.trim())
      || !(row[9]===null || typeof row[9]==="string")) throw new Error();
    const result=await db.query(`INSERT INTO sirat_sources.heritage_accounts
      (id,collection,title,edition,locator,source_url,checked_on,narrative,limits,related_study,visible_in_preview)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,true) ON CONFLICT (id) DO NOTHING`,row);
    added+=result.rowCount;
  }
  await db.query("COMMIT");
  console.log({added,unchanged:rows.length-added});
} catch(error) {
  console.error("Heritage staging failed",error.code || error.name);
  process.exitCode=1;
} finally { await db.end(); }
