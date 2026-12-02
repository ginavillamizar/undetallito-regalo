const { Pool } = require('pg');
let attachDatabasePool = null;
try {
  ({ attachDatabasePool } = require('@vercel/functions'));
} catch (e) {}

let sharedPool = null;

function getPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!sharedPool) {
    sharedPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 8000
    });
    if (typeof attachDatabasePool === 'function') {
      try { attachDatabasePool(sharedPool); } catch (e) {}
    }
  }
  return sharedPool;
}

async function dbQuery(text, params = []) {
  const pool = getPool();
  if (!pool) throw new Error('NO_DB');
  return pool.query(text, params);
}

module.exports = { getPool, dbQuery };
