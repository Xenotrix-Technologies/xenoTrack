// Load environment variables before importing any application modules
require('./core/config/env');

const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const db = require('./core/config/database');
const { errorHandler, notFound } = require('./core/middleware/errorHandler');

// Modular Monolith Routes
const authRoutes = require('./modules/auth/auth.routes');
const dashboardRoutes = require('./modules/dashboard/dashboard.routes');
const memberRoutes = require('./modules/members/member.routes');
const programRoutes = require('./modules/programs/program.routes');
const groupRoutes = require('./modules/groups/group.routes');
const enrollmentRoutes = require('./modules/groups/enrollment.routes');
const staffRoutes = require('./modules/staff/staff.routes');
const attendanceRoutes = require('./modules/attendance/attendance.routes');
const feeRoutes = require('./modules/fees/fee.routes');
const reportRoutes = require('./modules/reports/report.routes');
const settingsRoutes = require('./modules/settings/settings.routes');

const app = express();

// Behind Nginx/reverse proxy in Docker/prod, trust the first proxy hop so
// req.ip, secure cookies, and rate limiting use X-Forwarded-* correctly.
if (process.env.TRUST_PROXY) {
  const v = process.env.TRUST_PROXY;
  app.set('trust proxy', v === 'true' ? 1 : v === 'false' ? false : (Number.isNaN(Number(v)) ? v : Number(v)));
} else if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

// ── Security & Middleware ──
app.use(helmet({
  crossOriginResourcePolicy: false,
}));

const isProduction = process.env.NODE_ENV === 'production';

const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:3000',
  'http://localhost:5173',
  'http://localhost:8080',
  'https://localhost:8443',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:8080',
  'https://127.0.0.1:8443',
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow tools without an origin header (Postman, curl), configured origins,
    // and arbitrary localhost ports only outside production.
    if (!origin || allowedOrigins.includes(origin) || (!isProduction && (origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:')))) {
      return callback(null, true);
    }
    const err = new Error('CORS blocked: origin not allowed');
    err.status = 403;
    return callback(err);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== 'test') {
  // Structured Apache combined format in production; concise dev format locally.
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// ── Static uploads ──
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// ── Health check (public; verifies DB connectivity) ──
app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ status: 'ok', db: 'ok', timestamp: new Date().toISOString() });
  } catch (err) {
    res.status(503).json({ status: 'degraded', db: 'error', message: err.message });
  }
});

// ── Modular Domain API Routes ──
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/programs', programRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/settings', settingsRoutes);

// ── Error handling ──
app.use(notFound);
app.use(errorHandler);

module.exports = app;
