
// Ensure centralized env loading has run even when this module is imported directly
require('./env');

const mysql = require('mysql2/promise');

// Validate required environment variables
const requiredVariables = [
  'DB_HOST',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME'
];

const missingVariables = requiredVariables.filter(
  (key) => process.env[key] === undefined
);

if (missingVariables.length > 0) {
  throw new Error(
    `Missing database environment variables: ${missingVariables.join(', ')}`
  );
}

// MySQL connection pool.
// DB_SSL=true encrypts the connection (required/verified by mysql2 v3.14+ for
// caching_sha2_password). For self-signed MySQL certs provide a trusted CA
// via DB_SSL_CA (path to PEM). When no CA is provided, rejectUnauthorized
// defaults to false unless explicitly set to 'true'.
const fs = require('fs');

const useTls = process.env.DB_SSL === 'true';

function buildSslConfig() {
  if (!useTls) return undefined;

  const ssl = {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED === 'true',
  };

  if (process.env.DB_SSL_CA) {
    ssl.ca = fs.readFileSync(process.env.DB_SSL_CA, 'utf8');
    // When an explicit CA is supplied, verify the server certificate.
    if (process.env.DB_SSL_REJECT_UNAUTHORIZED === undefined) {
      ssl.rejectUnauthorized = true;
    }
  } else if (process.env.DB_SSL_REJECT_UNAUTHORIZED === undefined) {
    // No CA provided: keep TLS encryption but don't fail on MySQL's self-signed cert.
    ssl.rejectUnauthorized = false;
  }

  return ssl;
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),

  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  ssl: buildSslConfig(),
  // Needed for caching_sha2_password over non-TLS internal/local connections.
  allowPublicKeyRetrieval: !useTls,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  timezone: '+00:00',
  dateStrings: true,
  decimalNumbers: true
});

// Verify database connectivity
pool.getConnection()
  .then((conn) => {
    console.log('MySQL connected successfully');
    conn.release();
  })
  .catch((err) => {
    console.error('MySQL connection failed:', err.message);
  });

module.exports = pool;
