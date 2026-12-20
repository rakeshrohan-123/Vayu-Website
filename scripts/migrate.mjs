import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import pg from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error(
    "DATABASE_URL is not set. Add it to .env.local or the environment.",
  );
  process.exit(1);
}

const migrationsDir = path.join(process.cwd(), "db", "migrations");
const client = new pg.Client({ connectionString });

try {
  await client.connect();

  await client.query(`
    create table if not exists schema_migrations (
      version text primary key,
      applied_at timestamptz not null default now()
    )
  `);

  const files = (await readdir(migrationsDir))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const { rowCount } = await client.query(
      "select 1 from schema_migrations where version = $1",
      [file],
    );

    if (rowCount) {
      console.log(`skip  ${file}`);
      continue;
    }

    const sql = await readFile(path.join(migrationsDir, file), "utf8");
    await client.query("begin");
    try {
      await client.query(sql);
      await client.query(
        "insert into schema_migrations (version) values ($1)",
        [file],
      );
      await client.query("commit");
      console.log(`apply ${file}`);
    } catch (error) {
      await client.query("rollback");
      throw error;
    }
  }

  console.log("Database is up to date.");
} finally {
  await client.end();
}
