import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { neon } from '@neondatabase/serverless';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function runMigration() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('Missing DATABASE_URL in environment (.env).');
    process.exit(1);
  }

  const sql = neon(databaseUrl);
  const migrationSql = readFileSync(resolve(__dirname, 'migrations/001_init.sql'), 'utf-8');

  // Split statements safely on semicolon followed by newline
  const statements = migrationSql
    .split(/;\s*\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !s.startsWith('--'));

  for (const stmt of statements) {
    await sql(stmt);
  }

  console.log(`Neon migration applied successfully (${statements.length} statements).`);
}

runMigration().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
