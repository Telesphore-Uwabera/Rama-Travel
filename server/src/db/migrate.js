/**
 * Runs schema.sql against the configured PostgreSQL database.
 * Usage: npm run db:migrate
 */
const fs   = require('fs');
const path = require('path');
const pool = require('./pool');

async function migrate() {
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  const client = await pool.connect();
  try {
    console.log('⏳ Running migrations…');
    await client.query(sql);
    console.log('✅ Migration complete – all tables created.');
  } catch (err) {
    console.error('❌ Migration failed:', err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
