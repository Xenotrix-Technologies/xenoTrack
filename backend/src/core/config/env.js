const path = require('path');
const dotenv = require('dotenv');

// Centralized environment loading.
// Import this module once, before any application modules that read process.env.
//
// Priority (dotenv never overwrites already-defined variables):
//   1. Existing process.env (Docker Compose maps MYSQL_* to DB_* for the backend)
//   2. backend/.env   (DB_* config for running Node.js directly on Ubuntu)
//   3. <repo>/.env    (MYSQL_* / JWT_* config for Docker Compose)
//   4. .env in the current working directory
const envFiles = [
  path.resolve(__dirname, '../../../.env'), // backend/.env
  path.resolve(__dirname, '../../../../.env'), // repository root .env
];

for (const file of envFiles) {
  dotenv.config({ path: file });
}

dotenv.config();

module.exports = process.env;
