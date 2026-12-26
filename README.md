# Xenotrack — Institute Management System

A full-stack, local-first institute management system for tuition centres, gyms, sports academies, dance classes, and any membership or class-based organisation.

---

## Architectural Overview

Xenotrack is engineered with two modern architectural patterns:
1. **Frontend**: **Feature-Based + Layered Architecture**
2. **Backend**: **Modular Monolith + Clean Architecture (Controller -> Service -> Repository)**

---

## Features

| Module | Capabilities |
|---|---|
| **Auth** | JWT login, refresh tokens, role-based access (Admin / Staff), bcrypt passwords |
| **Dashboard** | Metrics, dynamic charts (Recharts), recent activity, attendance trends |
| **Members** | Full CRUD, search, status filters, member profile, enrollment history |
| **Programs** | Create and manage academic / training programs with default fee plans |
| **Groups** | Batch & group management with schedules, assigned staff, capacities |
| **Attendance** | Session-based marking, batch entry, edit window, attendance history |
| **Fee Plans** | Configurable billing cycles, late fee grace periods, discounts |
| **Fee Records** | Auto-calculated balances, status tracking, overdue monitoring |
| **Payments** | Full/partial payments, printable receipts, reversible audit transactions |
| **Reports** | Attendance, fee collections, outstanding balances with CSV export |
| **Settings** | Institute configuration, custom fields, audit activity logs |
| **Security** | Rate limiting, parameterized SQL queries, JWT verification, RBAC |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 19 + Vite |
| **Frontend Architecture** | Feature-Based + Layered Architecture (`features/`, `shared/`) |
| **Routing & State** | React Router v7, React Context API (`AuthContext`) |
| **UI & Styling** | Custom CSS Design System (`styles/global.css`) + React Icons + Recharts |
| **HTTP Client** | Axios with automated token refresh interceptors |
| **Backend Framework** | Node.js + Express.js |
| **Backend Architecture** | Modular Monolith + Clean Architecture (3-Tier Layering) |
| **Database** | MySQL 8+ |
| **Auth** | JWT (15m access token + 7d refresh token) + bcryptjs |
| **Validation** | express-validator |
| **Testing** | Jest + Supertest (Backend unit and integration tests) |

---

## Project Structure

```
xenoTrack/
├── backend/
│   ├── Dockerfile                          # Production image running as non-root appuser
│   ├── .env.example                        # Backend env template for direct Node.js runs
│   ├── scripts/migrate-passwords.js        # Idempotent bcrypt password migration
│   ├── src/
│   │   ├── app.js                          # Express app configuration & modular route mounting
│   │   ├── server.js                       # Server entry point & DB connection check
│   │   ├── core/                           # Shared cross-cutting concerns & foundational layer
│   │   │   ├── config/                     # MySQL pool, JWT configuration, centralized env loader
│   │   │   ├── database/                   # Centralized database interface
│   │   │   ├── middleware/                 # auth, validate, errorHandler
│   │   │   └── utils/                      # activityLogger, helpers
│   │   └── modules/                        # Domain feature modules (Modular Monolith)
│   │       ├── auth/                       # controller, service, repository, routes
│   │       ├── dashboard/                  # controller, service, repository, routes
│   │       ├── members/                    # controller, service, repository, routes
│   │       ├── programs/                   # controller, service, repository, routes
│   │       ├── groups/                     # controller, service, repository, routes (groups & enrollments)
│   │       ├── staff/                      # controller, service, repository, routes
│   │       ├── attendance/                 # controller, service, repository, routes
│   │       ├── fees/                       # controller, service, repository, routes
│   │       ├── payments/                   # controller, service, repository, routes
│   │       ├── reports/                    # controller, service, repository, routes
│   │       └── settings/                   # controller, service, repository, routes
│   ├── __tests__/                          # Jest test suites (auth, calculations)
│   ├── .env.example                        # Backend environment template
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                         # Main router & route guard definitions
│   │   ├── main.jsx                        # Application root render & toast container
│   │   ├── features/                       # Feature-sliced modules
│   │   │   ├── auth/                       # pages (LoginPage), services, index
│   │   │   ├── dashboard/                  # pages (AdminDashboard, StaffDashboard), services, index
│   │   │   ├── members/                    # pages (MembersPage, MemberProfile), services, index
│   │   │   ├── programs/                   # pages (ProgramsPage), services, index
│   │   │   ├── groups/                     # pages (GroupsPage, GroupDetail), services, index
│   │   │   ├── staff/                      # pages (StaffPage, ProfilePage), services, index
│   │   │   ├── attendance/                 # pages (AttendancePage, MarkAttendance), services, index
│   │   │   ├── fees/                       # pages (FeePlansPage, FeeRecordsPage), services, index
│   │   │   ├── payments/                   # pages (PaymentsPage, ReceiptPage), services, index
│   │   │   ├── reports/                    # pages (AttendanceReport, CollectionReport, OutstandingReport), services, index
│   │   │   └── settings/                   # pages (SettingsPage, ActivityLogsPage), services, index
│   │   ├── shared/                         # Reusable shared layer
│   │   │   ├── api/                        # Axios instance with interceptors
│   │   │   ├── components/
│   │   │   │   ├── layout/                 # AppLayout, Sidebar, Topbar
│   │   │   │   └── ui/                     # Reusable UI primitives (Modal)
│   │   │   ├── context/                    # AuthContext & useAuth hook
│   │   │   └── pages/                      # NotFoundPage
│   │   ├── services/                       # Centralized feature service re-exports
│   │   └── styles/                         # Global theme & typography styles (global.css)
│   ├── .env.example                        # Frontend environment template
│   ├── 40-generate-tls-cert.sh             # Generates ephemeral self-signed TLS cert at startup
│   ├── Dockerfile                          # Multi-stage Vite build + hardened Nginx runtime
│   ├── nginx.conf                          # HTTP :80 + HTTPS :443 server blocks
│   ├── snippets/                           # Shared security headers & location blocks
│   ├── vite.config.js                      # Vite config with local proxy to :5000
│   └── package.json
│
├── database/
│   └── schema.sql                          # Complete MySQL setup (Database, Tables & Seed Data)
│
├── .env.example                            # Root environment template for Docker Compose
├── .github/workflows/ci.yml                # CI: backend tests/audit, frontend build, Docker build
├── docker-compose.yml                      # Full stack: MySQL + backend + frontend
├── package.json                            # Root orchestration scripts
├── scripts/
│   ├── backup-db.sh                        # Consistent gzipped MySQL backup
│   └── restore-db.sh                       # Restore a backup into the Docker DB
└── README.md
```

---

## Prerequisites

- **Docker Setup**: Docker Engine + Docker Compose v2 (recommended; no local Node.js/MySQL needed)
- **Local Setup**: Node.js ≥ 18 and MySQL 8.0+

---

## Docker Setup (Recommended)

The entire stack (MySQL 8.0 + Node.js API + React/Nginx frontend) runs with a single Compose file, with secrets supplied from a root `.env` file.

### 1. Configure environment

```bash
cp .env.example .env
```

Then **replace every placeholder** in `.env` with strong random values, e.g.:

```bash
openssl rand -hex 32   # use for MYSQL_ROOT_PASSWORD, MYSQL_PASSWORD, JWT_SECRET, JWT_REFRESH_SECRET
```

| Variable | Purpose |
|---|---|
| `MYSQL_ROOT_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD` | MySQL container credentials; `database/schema.sql` is imported automatically on first container start. Compose maps these to the backend's `DB_*` variables. |
| `JWT_SECRET`, `JWT_REFRESH_SECRET` | Signing keys for access/refresh tokens |
| `FRONTEND_URL` | Allowed production CORS origin (default `http://localhost:8080`; e.g. `https://localhost:8443`) |

> Root `.env`/`.env.example` hold `MYSQL_*` for Docker Compose; `backend/.env`/`backend/.env.example` hold `DB_*` for running Node.js directly on Ubuntu. Both are gitignored and excluded from Docker build contexts by `.dockerignore`, and the examples contain only placeholders — never commit real secrets.

### 2. Start the stack

```bash
docker compose up -d --build
```

On first boot MySQL initializes `xenotrack` from `./database/schema.sql` (tables + demo seed data). The backend waits for the DB healthcheck before starting.

### 3. Access the application

| Endpoint | URL | Notes |
|---|---|---|
| Frontend (HTTP) | http://localhost:8080 | Local development |
| Frontend (HTTPS) | https://localhost:8443 | Self-signed certificate generated at container startup; accept the browser warning |
| API health (via Nginx proxy) | http://localhost:8080/api/health or https://localhost:8443/api/health | Returns `{"status":"ok", ...}` |

Only the frontend publishes ports to the host (`8080`, `8443`). MySQL (`3306`) and the API (`5000`) stay on the internal `xenotrack-network`.

### 4. Useful commands

```bash
docker compose ps                           # service status & health
docker compose logs -f backend              # follow a service's logs (db / backend / frontend)
docker compose exec -T db sh -lc 'mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" -D "$MYSQL_DATABASE" -e "SHOW TABLES;"'
docker compose down                         # stop containers (keeps mysql_data volume)
docker compose down -v                      # stop AND delete the database volume (destructive)
./scripts/backup-db.sh                      # create a compressed DB backup
./scripts/restore-db.sh backups/<file>.sql.gz
```

### 5. What changed in the Dockerfiles, Nginx config, and Compose file

**`backend/Dockerfile`**
- Multi-stage build: `apk upgrade --no-cache` patches Alpine OS packages; production deps installed via `npm ci --omit=dev`; npm/npx removed from the runtime stage (not needed to run the app, reduces CVE surface).
- Creates a dedicated non-root user `appuser` (`uid=10001`, group `nodejs`), creates a writable `/app/uploads` (persisted via named volume `backend_uploads`), adds a Docker `HEALTHCHECK`, and switches with `USER appuser` — the API no longer runs as `root`. Runs `node src/server.js` directly.

**`frontend/Dockerfile`**
- Multi-stage build: Vite builds the React app in `node:22-alpine`, and `nginx:alpine` serves only the compiled `dist` assets.
- Installs `openssl` in the runtime stage and copies `40-generate-tls-cert.sh` into `/docker-entrypoint.d/` so an ephemeral self-signed TLS certificate is generated on every container start (never baked into the image).
- Patches Alpine OS packages (`apk upgrade --no-cache`), runs as non-root `USER nginx`, exposes `8080` and `8443`, and adds a Docker `HEALTHCHECK`.

**`frontend/nginx.conf`, `frontend/snippets/security-headers.conf`, `frontend/snippets/locations.conf`, `frontend/40-generate-tls-cert.sh`**
- Full `nginx.conf` compatible with non-root: `pid /tmp/nginx.pid`, writable `/tmp/*_temp` dirs, HTTP on `8080` and HTTPS on `8443` (TLS 1.2/1.3, session cache).
- Security headers on SPA responses: `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, plus `Strict-Transport-Security` on HTTPS only (via a `map $server_port` so no duplicate/incorrect HSTS on plain HTTP).
- Shared `location /` (React SPA fallback) and `location /api/` (reverse proxy to `http://backend:5000` with forwarded headers). API responses rely on Express Helmet so security headers aren't duplicated.
- Startup script generates a 2048-bit self-signed cert with `SAN=DNS:localhost,IP:127.0.0.1` at `/etc/nginx/certs/`.

**`docker-compose.yml`**
- **Passwords via environment only**: secrets come from `.env`; no credentials are baked into images. `MYSQL_*` configures the DB and is passed to the backend as `DB_*`; `FRONTEND_URL` (default `http://localhost:8080`) is passed for production CORS.
- **Schema auto-init**: `./database/schema.sql` mounted read-only into `/docker-entrypoint-initdb.d/01-schema.sql`; persistent storage in the named `mysql_data` volume.
- **Healthcheck without password on CLI**: `mysqladmin ping -h 127.0.0.1 --silent` avoids exposing the root password in process args/logs, and `backend.depends_on.db.condition: service_healthy` ensures the API starts only after MySQL is ready.
- **Least-privilege exposure**: `backend` uses `expose: ["5000"]` and `db` has no `ports` — only `frontend` publishes `8080:8080` and `8443:8443`. All services share the internal bridge network `xenotrack-network`. Persistent volumes: `mysql_data`, `mysql_certs`, `backend_uploads`.
- **Resource limits**: `deploy.resources.limits` caps CPU/memory per service (`db` 1.0 CPU / 512M, `backend` 0.5 / 256M, `frontend` 0.25 / 128M).
- **TLS to MySQL, tagged images & log rotation**: MySQL starts with `--require-secure-transport=ON` (rejects non-TLS TCP clients). `DB_SSL=true` encrypts backend↔MySQL traffic and verifies the MySQL server certificate against the CA published via `mysql_certs` (`DB_SSL_CA=/certs/ca.pem`). `TRUST_PROXY=1` configures Express to trust the first reverse-proxy hop. `IMAGE_TAG` tags built images for releases/rollbacks, and `logging` rotates container logs (`10m` × 3 files).
- `restart: unless-stopped` on all services for automatic recovery.

**Related hardening**
- `backend/src/app.js`: in `NODE_ENV=production`, CORS allows only configured origins instead of any `localhost:*` port, disallowed origins return `403`, and `trust proxy` honors `X-Forwarded-*` from Nginx.
- `.env.example`: secrets are placeholders (previously real JWT secrets were present) and includes `FRONTEND_URL`.

> **Production note:** the bundled HTTPS certificate is self-signed for local use. For a deployed instance, terminate TLS with a trusted certificate (e.g. via a reverse proxy or mounted cert/key), set `FRONTEND_URL` to the public origin, and rotate all secrets in `.env`.

### Production environment file (`.env.production`)
A gitignored `.env.production` with freshly generated strong `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD`, `JWT_SECRET`, and `JWT_REFRESH_SECRET`, `NODE_ENV=production`, `TRUST_PROXY=1`, and `FRONTEND_URL` placeholder is prepared (`chmod 600`). Validate it with:

```bash
docker compose --env-file .env.production config --quiet
```

Before activating on an existing database volume, rotate the MySQL user/root passwords inside MySQL to match `.env.production` during a maintenance window (Docker does **not** change passwords on an existing `mysql_data` volume). Then run `docker compose --env-file .env.production up -d --build`. Replace `FRONTEND_URL=https://xenotrack.example.com` with your real HTTPS domain and mount a trusted TLS certificate/key.

---

## Quick Start (Local Setup)

### 1. Database Setup (MySQL)

Run the single unified schema & seed script in MySQL:

```bash
# Import schema and initial seed data
mysql -u root -p < database/schema.sql
```

*(This automatically creates the `xenotrack` database, creates all 18 tables, and seeds initial demo data).*

---

### 2. Configure Environment Files

**Backend:**
Copy `backend/.env.example` to `backend/.env` and set the `DB_*` variables for your local MySQL 8.0 instance (plus `JWT_SECRET` / `JWT_REFRESH_SECRET`):

```bash
cp backend/.env.example backend/.env
```

**Frontend:**
Copy `frontend/.env.example` to `frontend/.env` (uses `/api`, which Vite proxies to Express on port 5000).

---

### 3. Install Dependencies & Start Services

You can install and run both servers from the project root or individually:

#### Option A: From Root
```bash
# Install dependencies for both backend and frontend
npm run install:all

# In terminal 1: Start backend
npm run start:backend

# In terminal 2: Start frontend
npm run start:frontend
```

#### Option B: Individually
```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

- Backend API: **http://localhost:5000**
- Frontend Client: **http://localhost:3000** (Vite proxies `/api` requests to Express on port 5000)

> Vite's proxy targets `localhost:5000` on the host. If you run the frontend locally with Vite while the backend is in Docker, publish the backend on loopback (`127.0.0.1:5000:5000` in `docker-compose.yml`) or run Express directly on the host; otherwise use the containerized frontend at `http://localhost:8080`.

---

## Demo Credentials (Local Development)

| Role | Email | Password |
|---|---|---|
| **Admin** | admin@xenotrack.com | 12345xeno |
| **Staff** | staff@xenotrack.local | Staff@1234 |

---

## Running Verification & Tests

### Backend Unit & Integration Tests
```bash
npm run test:backend
# or: cd backend && npm test
```
All 17 test suites verify authentication, calculations, permissions, and database operations.

### Frontend Production Build
```bash
npm run build:frontend
# or: cd frontend && npm run build
```
Compiles with Vite with zero errors.

---

## Production Checks & Deployment

All ten production checks below were verified against the Docker stack, with issues fixed as noted.

| # | Check | Status / What was verified & fixed |
|---|---|---|
| 1 | **MySQL connection & migrations** | Backend connects to MySQL 8 over TLS (`DB_SSL=true`) and verifies the server cert against the MySQL container's CA (`DB_SSL_CA`, shared via `mysql_certs` volume); `/api/health` now runs `SELECT 1` and returns `503` if the DB is unreachable. `database/schema.sql` is applied once on empty `mysql_data` volume (includes `CREATE DATABASE IF NOT EXISTS`, 18 tables, demo seed). **Fixed:** seeded demo passwords were plaintext; now bcrypt hashes. Added idempotent migration `npm run migrate` (`backend/scripts/migrate-passwords.js`) for existing deployments. |
| 2 | **Password hashing & JWT expiration** | **Fixed:** plaintext password fallback removed from `auth.service.js`; staff creation and password reset now hash with bcrypt (cost 12) in `staff.service.js`. Running DB users migrated to `$2a$12$` hashes. Tokens: access `15m`, refresh `7d` (now passed via `JWT_EXPIRES_IN` / `JWT_REFRESH_EXPIRES_IN` in Compose). `jwt.js` fails fast in production if secrets are missing, <32 chars, or identical. Expired tokens return `401`; refresh tokens rotate and are revoked on logout. |
| 3 | **Input validation & SQL injection** | `express-validator` returns `422` on invalid input. All repository queries use parameterized `?` placeholders; dynamic `WHERE` clauses are assembled only from fixed SQL fragments. Verified with SQLi payloads (`' OR '1'='1`, `'; DROP TABLE members; --`, `UNION SELECT`, `SLEEP`) returning `200` with data intact. Upgraded `mysql2` to fix a high-severity SQLi advisory (`npm audit --omit=dev`: **0 vulnerabilities**). |
| 4 | **CORS configuration** | In `NODE_ENV=production`, `backend/src/app.js` allows only `FRONTEND_URL` plus explicit local dev origins; unknown origins return `403`, preflight returns `204`. Compose passes `FRONTEND_URL` (default `http://localhost:8080`; set `https://localhost:8443` when using HTTPS). |
| 5 | **Docker health checks** | All three services have healthchecks and report `healthy`: `db` (`mysqladmin ping`, no password on CLI), `backend` (`GET /api/health` incl. DB check), `frontend` (`wget /`). `backend` waits for `db` healthy; `frontend` waits for `backend` healthy. `restart: unless-stopped` on all services. |
| 6 | **Persistent MySQL volumes** | Named volume `mysql_data` stores `/var/lib/mysql`. Verified member rows and hashed users survive `docker compose restart db`. |
| 7 | **Database backup & restore** | Added `scripts/backup-db.sh` (consistent `mysqldump --single-transaction` + gzip into `backups/`) and `scripts/restore-db.sh` (prompts before overwriting; `--yes` to skip). Verified backup + restore round-trip. See commands below. |
| 8 | **Nginx reverse proxy & HTTPS** | Nginx proxies `/api/` to `http://backend:5000` with forwarded headers; serves SPA on `http://localhost:8080` and HTTPS on `https://localhost:8443` (TLS 1.2/1.3, ephemeral self-signed cert at startup). Security headers on SPA responses (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) and HSTS on HTTPS only; Helmet secures API responses. **Production:** mount a trusted certificate/key and replace the self-signed cert, and set `FRONTEND_URL` to the public origin. |
| 9 | **Application logging** | Morgan uses `combined` format in production (IP, method, path, status, bytes, latency, user-agent) and `dev` locally; errors are logged by `errorHandler`. All Compose services use `json-file` logging with rotation (`max-size: 10m`, `max-file: 3`). |
| 10 | **CI/CD deployment & rollback** | Added `.github/workflows/ci.yml` (backend `npm ci` + Jest + `npm audit --omit=dev --audit-level=high`; frontend `npm ci` + build; `docker compose config --quiet` + image builds). Compose images are tagged via `IMAGE_TAG` (default `latest`). Rollback runbook below. |

### Migrations, backup & restore

```bash
# Apply idempotent migrations to an existing database (e.g. after upgrading an older deployment)
docker compose exec -T backend npm run migrate

# Backup (writes backups/xenotrack-YYYYMMDD-HHMMSS.sql.gz)
./scripts/backup-db.sh

# Restore (asks for confirmation; pass --yes for non-interactive use)
./scripts/restore-db.sh backups/xenotrack-YYYYMMDD-HHMMSS.sql.gz
```

### Deployment & rollback runbook

```bash
# Deploy a tagged release
export IMAGE_TAG=v1.2.3
cp .env.example .env && # set strong secrets in .env
docker compose up -d --build
docker compose ps                      # all services healthy
curl -fsS http://localhost:8080/api/health

# Rollback to a previous release
git checkout <previous-release-commit>
docker compose up -d --build           # or: IMAGE_TAG=<previous-tag> docker compose up -d
# If a DB migration caused the failure, restore the last backup first:
./scripts/restore-db.sh backups/<backup-before-deploy>.sql.gz
```

> Keep backups outside the container/volume (e.g. offsite or object storage) and rotate `JWT_SECRET` / `JWT_REFRESH_SECRET` / MySQL passwords after any suspected compromise.

---

## API Endpoints

| Module | Route | Methods |
|---|---|---|
| **Auth** | `/api/auth` | `POST /login`, `POST /logout`, `POST /refresh`, `GET /me`, `POST /change-password` |
| **Dashboard** | `/api/dashboard` | `GET /admin`, `GET /staff` |
| **Members** | `/api/members` | `GET /`, `POST /`, `GET /:id`, `PUT /:id`, `PATCH /:id/status` |
| **Programs** | `/api/programs` | `GET /`, `POST /`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| **Groups** | `/api/groups` | `GET /`, `POST /`, `GET /:id`, `PUT /:id`, `POST /:id/staff`, `DELETE /:id/staff/:staffId` |
| **Enrollments** | `/api/enrollments` | `POST /`, `PATCH /:id` |
| **Staff** | `/api/staff` | `GET /`, `POST /`, `GET /:id`, `PUT /:id`, `POST /:id/reset-password` |
| **Attendance** | `/api/attendance` | `GET /sessions`, `POST /sessions`, `GET /sessions/:id`, `POST /records/bulk`, `PUT /records/:id` |
| **Fees** | `/api/fees` | `GET /plans`, `POST /plans`, `PUT /plans/:id`, `GET /records`, `POST /records`, `PUT /records/:id` |
| **Payments** | `/api/payments` | `GET /`, `POST /`, `GET /:id/receipt`, `POST /:id/reverse` |
| **Reports** | `/api/reports` | `GET /attendance`, `GET /collections`, `GET /outstanding-fees` |
| **Settings** | `/api/settings` | `GET /`, `PUT /`, `GET /activity-logs` |
| **Health** | `/api/health` | `GET /` |

---

## Security Features

- **bcrypt Hashing**: Passwords stored as salted bcrypt hashes.
- **Dual-Token JWT**: Short-lived access tokens (15m) + secure rotating refresh tokens (7d).
- **Brute-Force Protection**: Rate limiting on sensitive authentication routes (`express-rate-limit`, 10 attempts / 15 min per IP; in-memory store resets on container restart — use a shared store for multi-replica deployments).
- **Parameterized SQL Queries**: Complete protection against SQL injection.
- **RBAC & Multi-Tenant Scoping**: Role (`admin`/`staff`) and institute-level scoping enforced on all routes.
- **Financial Audit Logging**: Non-destructive payment reversals and full activity trail.
- **Container Hardening**: Non-root backend process, internal-only DB/API ports, resource limits, credential-free healthcheck, and secrets excluded from images.
- **Transport & Browser Security**: Optional local HTTPS on `:8443`, HSTS, and CSP/security headers on both Nginx-served frontend and Helmet-protected API responses.

---

## License

MIT
