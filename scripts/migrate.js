const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

function loadEnvLocal() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

async function migrate() {
  loadEnvLocal();
  const connStr = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!connStr) throw new Error('Missing DATABASE_URL');

  const client = new Client({ connectionString: connStr });
  await client.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS calendars (
        slug TEXT PRIMARY KEY,
        order_id TEXT NOT NULL,
        edit_token TEXT NOT NULL,
        activation_code TEXT,
        payload JSONB NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      ALTER TABLE calendars ADD COLUMN IF NOT EXISTS activation_code TEXT;
      CREATE INDEX IF NOT EXISTS idx_calendars_order_id ON calendars (order_id);

      CREATE TABLE IF NOT EXISTS activation_codes (
        code TEXT PRIMARY KEY,
        order_id TEXT NOT NULL,
        reference_code TEXT NOT NULL,
        buyer_contact TEXT,
        is_used BOOLEAN NOT NULL DEFAULT FALSE,
        used_by_slug TEXT,
        used_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS idx_activation_codes_order ON activation_codes (order_id);

      CREATE TABLE IF NOT EXISTS payment_verifications (
        id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        order_id TEXT NOT NULL,
        method TEXT NOT NULL,
        plan TEXT NOT NULL,
        reference_code TEXT UNIQUE NOT NULL,
        image_hash TEXT UNIQUE NOT NULL,
        amount_detected NUMERIC,
        currency TEXT,
        recipient_detected TEXT,
        buyer_contact TEXT,
        unlock_code TEXT NOT NULL,
        bonus_code TEXT,
        receipt_thumb TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS idx_payments_created_at ON payment_verifications (created_at DESC);
    `);
    console.log('Migration OK: calendars + activation_codes (single-use) + payment_verifications ready.');
  } finally {
    await client.end();
  }
}

migrate().catch((err) => { console.error(err); process.exit(1); });
