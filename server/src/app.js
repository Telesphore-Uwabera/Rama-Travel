require('dotenv').config();
const express     = require('express');
const helmet      = require('helmet');
const cors        = require('cors');
const cookieParser= require('cookie-parser');
const rateLimit   = require('express-rate-limit');
const path        = require('path');

const authRoutes       = require('./routes/authRoutes');
const visaRoutes       = require('./routes/visaRoutes');
const bookingRoutes    = require('./routes/bookingRoutes');
const contactRoutes    = require('./routes/contactRoutes');
const adminRoutes      = require('./routes/adminRoutes');
const newsletterRoutes = require('./routes/newsletterRoutes');
const appointmentRoutes= require('./routes/appointmentRoutes');
const contentRoutes    = require('./routes/contentRoutes');
const errorHandler     = require('./middleware/errorHandler');

const app  = express();
const PORT = process.env.PORT || 5000;

/* ── Security headers ───────────────────────────────────── */
app.use(helmet());

/* ── CORS ───────────────────────────────────────────────── */
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://127.0.0.1:5500',
  'http://127.0.0.1:5500',
  'http://127.0.0.1:5501',
  'http://127.0.0.1:5502',
  'http://127.0.0.1:5503',
  'http://localhost:5500',
  'http://localhost:5501',
  'http://localhost:5502',
  'http://localhost:5503',
  'http://localhost:3000',
  'https://telesphore-uwabera.github.io',
];

app.use(cors({
  origin: (origin, cb) => {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    return cb(new Error(`CORS: origin ${origin} not allowed`));
  },
  credentials: true,   // needed for HttpOnly refresh token cookie
}));

/* ── Body parsing ───────────────────────────────────────── */
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

/* ── Rate limiting ──────────────────────────────────────── */
// Strict limit for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,   // 15 minutes
  max: 20,
  message: { success: false, message: 'Too many requests. Please try again in 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// General API limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { success: false, message: 'Too many requests.' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', apiLimiter);
app.use('/api/auth', authLimiter);

/* ── Routes ─────────────────────────────────────────────── */
app.use('/api/auth',         authRoutes);
app.use('/api/visa',         visaRoutes);
app.use('/api/bookings',     bookingRoutes);
app.use('/api/contact',      contactRoutes);
app.use('/api/admin',        adminRoutes);
app.use('/api/newsletter',   newsletterRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/content',      contentRoutes);

/* ── Health check ───────────────────────────────────────── */
app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'ok', timestamp: new Date().toISOString() });
});

/* ── Serve static frontend in production ────────────────── */
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../../')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../../index.html'));
  });
}

/* ── 404 for unmatched API routes ───────────────────────── */
app.use('/api/*path', (req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
});

/* ── Global error handler ───────────────────────────────── */
app.use(errorHandler);

/* ── Start server ───────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n🚀 Rama Travels API running on http://localhost:${PORT}`);
  console.log(`   Environment : ${process.env.NODE_ENV || 'development'}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health\n`);
});

module.exports = app;
