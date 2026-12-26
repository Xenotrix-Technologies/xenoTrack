#!/usr/bin/env node
// One-time/idempotent migration: replace any legacy plaintext password_hash
// values in users with bcrypt hashes (cost 12).
const bcrypt = require('bcryptjs');
require('../src/core/config/env');
const db = require('../src/core/config/database');

const BCRYPT_RE = /^\$2[aby]\$\d{2}\$/;

async function migrate() {
  const [users] = await db.query('SELECT id, password_hash FROM users');
  const legacy = (users || []).filter((u) => !BCRYPT_RE.test(u.password_hash || ''));

  if (legacy.length === 0) {
    console.log('Password migration: no plaintext passwords found (up to date)');
    return;
  }

  for (const user of legacy) {
    const hash = await bcrypt.hash(user.password_hash, 12);
    await db.query('UPDATE users SET password_hash = ? WHERE id = ?', [hash, user.id]);
    console.log(`Password migration: hashed password for user id ${user.id}`);
  }
  console.log(`Password migration: ${legacy.length} user(s) migrated`);
}

migrate()
  .then(() => db.end())
  .catch(async (err) => {
    console.error('Password migration failed:', err.message);
    await db.end().catch(() => {});
    process.exitCode = 1;
  });
