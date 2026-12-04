const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// ============================================================================
// 1. SECURITY HEADERS & STRICT CORS
// ============================================================================
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

const ALLOWED_ORIGINS = new Set([
  'https://luhulima.my.id',
  'http://luhulima.my.id',
  'https://www.luhulima.my.id',
  'http://localhost:5173',
  'http://localhost:8080',
  'http://localhost:8085',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:8080',
  'http://127.0.0.1:8085',
]);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || ALLOWED_ORIGINS.has(origin)) {
        return cb(null, true);
      }
      return cb(new Error('CORS origin not allowed'));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '50mb' }));

// ============================================================================
// 2. ANTI-NOSQL INJECTION & PROTOTYPE POLLUTION SANITIZER
// ============================================================================
function sanitizeObject(val) {
  if (Array.isArray(val)) {
    return val.map(sanitizeObject);
  }
  if (val && typeof val === 'object') {
    const clean = {};
    for (const [k, v] of Object.entries(val)) {
      if (k.startsWith('$') || k === '__proto__' || k === 'constructor' || k === 'prototype') {
        continue;
      }
      clean[k] = sanitizeObject(v);
    }
    return clean;
  }
  return val;
}

app.use((req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeObject(req.query);
  }
  next();
});

// ============================================================================
// 3. IN-MEMORY RATE LIMITER (ANTI BRUTE-FORCE & SPAM)
// ============================================================================
function createRateLimiter({ windowMs, maxAttempts, message }) {
  const store = new Map();
  return (req, res, next) => {
    const ip = (req.ip || req.headers['x-forwarded-for'] || 'unknown').toString().split(',')[0].trim();
    const now = Date.now();
    const entry = store.get(ip);
    if (!entry || now > entry.resetAt) {
      store.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > maxAttempts) {
      const waitSec = Math.ceil((entry.resetAt - now) / 1000);
      return res.status(429).json({
        error: `${message} (coba lagi dalam ${waitSec} detik)`,
      });
    }
    return next();
  };
}

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxAttempts: 8,
  message: 'Terlalu banyak percobaan login',
});

const dateSubmitLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxAttempts: 15,
  message: 'Terlalu banyak pengiriman dalam waktu singkat',
});

// ============================================================================
// 4. STATIC UPLOADS (STRICT NOSNIFF) & MONGODB CONNECTION
// ============================================================================
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
app.use(
  '/uploads',
  express.static(uploadDir, {
    setHeaders: (res) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
    },
  })
);

const mongoUri = process.env.MONGO_URI || 'mongodb://portfolio_mongodb:27017/portfolio_nosql';
mongoose
  .connect(mongoUri)
  .then(() => console.log('Connected to MongoDB NoSQL'))
  .catch((err) => console.error('MongoDB connection error:', err));

const PortfolioSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, required: true },
    data: mongoose.Schema.Types.Mixed,
  },
  { strict: false, timestamps: true }
);

const PortfolioDoc = mongoose.model('PortfolioDoc', PortfolioSchema);

// ============================================================================
// 5. SERVER-SIDE AUTHENTICATION (SCRYPT HASH + HTTPONLY SIGNED COOKIE)
// ============================================================================
const AUTH_COOKIE_NAME = 'admin_session';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 jam
const ALLOWED_PORTFOLIO_KEYS = new Set(['bundle', 'wedding', 'portal', 'dateInvite']);

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== 'string' || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const storedBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

let cachedAuthConfig = null;

async function getAuthConfig() {
  if (cachedAuthConfig) return cachedAuthConfig;
  const envUser = (process.env.ADMIN_USER || 'riel').trim().toLowerCase();
  const envPass = process.env.ADMIN_PASSWORD || 'dinda';
  const envSecret = process.env.AUTH_SECRET || '';

  try {
    const doc = await PortfolioDoc.findOne({ key: 'admin_auth' }).lean();
    if (doc && doc.data && doc.data.passwordHash && doc.data.authSecret) {
      cachedAuthConfig = {
        username: doc.data.username || envUser,
        passwordHash: doc.data.passwordHash,
        authSecret: envSecret || doc.data.authSecret,
      };
      return cachedAuthConfig;
    }

    const initial = {
      username: envUser,
      passwordHash: hashPassword(envPass),
      authSecret: envSecret || crypto.randomBytes(32).toString('hex'),
    };
    await PortfolioDoc.findOneAndUpdate(
      { key: 'admin_auth' },
      { $set: { key: 'admin_auth', personKey: 'admin_auth', data: initial } },
      { upsert: true, new: true }
    );
    cachedAuthConfig = initial;
    return cachedAuthConfig;
  } catch (err) {
    // Fallback ephemeral in-memory if DB not ready yet
    return {
      username: envUser,
      passwordHash: hashPassword(envPass),
      authSecret: envSecret || crypto.randomBytes(32).toString('hex'),
    };
  }
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      try {
        out[k] = decodeURIComponent(v);
      } catch (_) {
        out[k] = v;
      }
    }
  });
  return out;
}

function signSessionToken(username, secret) {
  const payload = {
    u: username,
    exp: Date.now() + SESSION_TTL_MS,
    jti: crypto.randomBytes(8).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload || !payload.u || !payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch (_) {
    return null;
  }
}

function setSessionCookie(req, res, token) {
  const isHttps = req.secure || (req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https';
  const flags = [
    `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/',
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  ];
  if (isHttps) flags.push('Secure');
  res.setHeader('Set-Cookie', flags.join('; '));
}

function clearSessionCookie(req, res) {
  const isHttps = req.secure || (req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https';
  const flags = [`${AUTH_COOKIE_NAME}=`, 'HttpOnly', 'SameSite=Strict', 'Path=/', 'Max-Age=0'];
  if (isHttps) flags.push('Secure');
  res.setHeader('Set-Cookie', flags.join('; '));
}

async function requireAdmin(req, res, next) {
  try {
    const cfg = await getAuthConfig();
    const cookies = parseCookies(req);
    const token = cookies[AUTH_COOKIE_NAME];
    const session = verifySessionToken(token, cfg.authSecret);
    if (!session) {
      return res.status(401).json({ error: 'Unauthorized: Silakan login admin terlebih dahulu.' });
    }
    req.adminUser = session.u;
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
}

// Auth Endpoints
app.post('/api/admin/login', loginLimiter, async (req, res) => {
  try {
    const username = String(req.body?.username || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const cfg = await getAuthConfig();

    const userBuf = Buffer.from(username);
    const cfgUserBuf = Buffer.from(cfg.username);
    const userMatch = userBuf.length === cfgUserBuf.length && crypto.timingSafeEqual(userBuf, cfgUserBuf);
    const passMatch = verifyPassword(password, cfg.passwordHash);

    if (!userMatch || !passMatch) {
      return res.status(401).json({ error: 'Username atau password salah!' });
    }

    const token = signSessionToken(cfg.username, cfg.authSecret);
    setSessionCookie(req, res, token);
    return res.json({ ok: true, user: cfg.username });
  } catch (err) {
    return res.status(500).json({ error: 'Gagal memproses login.' });
  }
});

app.get('/api/admin/session', async (req, res) => {
  try {
    const cfg = await getAuthConfig();
    const cookies = parseCookies(req);
    const session = verifySessionToken(cookies[AUTH_COOKIE_NAME], cfg.authSecret);
    if (!session) {
      return res.status(401).json({ authenticated: false });
    }
    return res.json({ authenticated: true, user: session.u });
  } catch (_) {
    return res.status(401).json({ authenticated: false });
  }
});

app.post('/api/admin/logout', (req, res) => {
  clearSessionCookie(req, res);
  res.json({ ok: true });
});

app.post('/api/admin/change-password', requireAdmin, async (req, res) => {
  try {
    const currentPassword = String(req.body?.currentPassword || '');
    const newPassword = String(req.body?.newPassword || '');
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'Password baru minimal 6 karakter.' });
    }
    const cfg = await getAuthConfig();
    if (!verifyPassword(currentPassword, cfg.passwordHash)) {
      return res.status(401).json({ error: 'Password lama tidak sesuai.' });
    }
    const nextAuth = {
      username: cfg.username,
      passwordHash: hashPassword(newPassword),
      authSecret: cfg.authSecret,
    };
    await PortfolioDoc.findOneAndUpdate(
      { key: 'admin_auth' },
      { $set: { key: 'admin_auth', personKey: 'admin_auth', data: nextAuth } },
      { upsert: true, new: true }
    );
    cachedAuthConfig = nextAuth;
    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Gagal mengganti password.' });
  }
});

// ============================================================================
// 6. PORTFOLIO & DATE RESPONSES API (PROTECTED WRITE & SENSITIVE READS)
// ============================================================================
app.get('/api/portfolio/:key', async (req, res) => {
  try {
    if (!ALLOWED_PORTFOLIO_KEYS.has(req.params.key)) {
      return res.status(403).json({ error: 'Forbidden key' });
    }
    const doc = await PortfolioDoc.findOne({ key: req.params.key }).lean();
    res.json(doc ? doc.data : {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/portfolio/:key', requireAdmin, async (req, res) => {
  try {
    if (!ALLOWED_PORTFOLIO_KEYS.has(req.params.key)) {
      return res.status(403).json({ error: 'Forbidden key' });
    }
    const doc = await PortfolioDoc.findOneAndUpdate(
      { key: req.params.key },
      { $set: { key: req.params.key, personKey: req.params.key, data: req.body } },
      { upsert: true, new: true }
    );
    res.json(doc.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Date responses endpoints (GET & DELETE protected; POST rate-limited for /date page)
app.get('/api/date-responses', requireAdmin, async (req, res) => {
  try {
    const doc = await PortfolioDoc.findOne({ key: 'date_responses' }).lean();
    res.json(Array.isArray(doc?.data) ? doc.data : []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/date-responses', dateSubmitLimiter, async (req, res) => {
  try {
    const date = String(req.body?.date || '').trim().slice(0, 32);
    const dateReadable = String(req.body?.dateReadable || '').trim().slice(0, 80);
    const time = String(req.body?.time || '').trim().slice(0, 20);
    const activity = String(req.body?.activity || '').trim().slice(0, 200);
    const note = String(req.body?.note || '').trim().slice(0, 500);

    if (!date || !time || !activity) {
      return res.status(400).json({ error: 'Data tanggal, jam, dan aktivitas wajib diisi.' });
    }

    const entry = {
      id: `date_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      date,
      dateReadable,
      time,
      activity,
      note,
      createdAt: new Date().toISOString(),
    };
    const doc = await PortfolioDoc.findOne({ key: 'date_responses' });
    const existing = Array.isArray(doc?.data) ? doc.data : [];
    const next = [entry, ...existing].slice(0, 100);
    await PortfolioDoc.findOneAndUpdate(
      { key: 'date_responses' },
      { $set: { key: 'date_responses', personKey: 'date_responses', data: next } },
      { upsert: true, new: true }
    );
    res.json({ ok: true, entry });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/date-responses/:id', requireAdmin, async (req, res) => {
  try {
    const doc = await PortfolioDoc.findOne({ key: 'date_responses' });
    const existing = Array.isArray(doc?.data) ? doc.data : [];
    const next = existing.filter((item) => item.id !== req.params.id);
    await PortfolioDoc.findOneAndUpdate(
      { key: 'date_responses' },
      { $set: { key: 'date_responses', personKey: 'date_responses', data: next } },
      { upsert: true, new: true }
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// 7. HARDENED UPLOAD ENDPOINT (ADMIN ONLY + IMAGE WHITELIST + SIZE LIMIT)
// ============================================================================
const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']);
const ALLOWED_IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const safeExt = ALLOWED_IMAGE_EXT.has(ext) ? ext : '.jpg';
    const base = path
      .basename(file.originalname || 'photo', ext)
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 48);
    cb(null, `${Date.now()}-${base || 'img'}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024, files: 15 },
  fileFilter: (_, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (ALLOWED_IMAGE_MIME.has((file.mimetype || '').toLowerCase()) && ALLOWED_IMAGE_EXT.has(ext)) {
      return cb(null, true);
    }
    return cb(new Error('Hanya file gambar (JPG, PNG, WEBP, GIF) yang diizinkan.'));
  },
});

app.post('/api/upload', requireAdmin, (req, res) => {
  upload.array('photos', 15)(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Upload gagal.' });
    }
    const urls = (req.files || []).map((f) => ({
      id: String(Date.now() + Math.random()),
      url: `/uploads/${f.filename}`,
      caption: f.originalname,
    }));
    return res.json({ uploaded: urls });
  });
});

// ============================================================================
// 8. STATIC DIST & DYNAMIC OPENGRAPH SPA FALLBACK
// ============================================================================
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath, { index: false }));

let cachedIndexHtml = '';
let cachedIndexMtime = 0;

function getIndexTemplate() {
  const indexFile = path.join(distPath, 'index.html');
  const stat = fs.statSync(indexFile);
  if (!cachedIndexHtml || stat.mtimeMs !== cachedIndexMtime) {
    cachedIndexHtml = fs.readFileSync(indexFile, 'utf8');
    cachedIndexMtime = stat.mtimeMs;
  }
  return cachedIndexHtml;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toAbsoluteUrl(baseOrigin, maybeRelative) {
  if (!maybeRelative) return `${baseOrigin}/uploads/nikah/fotobersama1.jpeg`;
  if (/^https?:\/\//i.test(maybeRelative)) return maybeRelative;
  const cleanPath = maybeRelative.startsWith('/') ? maybeRelative : `/${maybeRelative}`;
  return `${baseOrigin}${cleanPath}`;
}

app.get('*', async (req, res) => {
  try {
    const htmlTemplate = getIndexTemplate();
    const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'https').split(',')[0].trim();
    const host = (req.headers['x-forwarded-host'] || req.get('host') || 'luhulima.my.id').split(',')[0].trim();
    const baseOrigin = `${proto}://${host}`;
    const pathname = (req.path || '/').toLowerCase();

    let bundle = {};
    try {
      const doc = await PortfolioDoc.findOne({ key: 'bundle' }).lean();
      if (doc && doc.data) bundle = doc.data;
    } catch (_) {}

    const wedding = bundle.wedding || {};
    const groom = wedding.couple?.groom?.shortName || 'Ado';
    const bride = wedding.couple?.bride?.shortName || 'Adinda';
    const eventDate = wedding.eventDateText || 'December 31, 2026';
    const rawGuest = String(req.query.to || req.query.tamu || '').trim().slice(0, 80);

    const portalSeo = bundle.portal?.seo || {};
    let metaTitle = portalSeo.ogTitle || 'Portal — Ado & Dinda (Portofolio & Undangan)';
    let metaDesc = portalSeo.ogDescription || 'Portal utama menuju Portofolio Karir Ado & Dinda serta Website Undangan Pernikahan kami.';
    let metaImage = toAbsoluteUrl(
      baseOrigin,
      portalSeo.ogImage || bundle.portal?.avatars?.groomPhoto || bundle.rielEmptywork?.profile?.avatarUrl || '/uploads/riel-avatar.jpg'
    );

    if (pathname.startsWith('/nikah')) {
      if (rawGuest) {
        metaTitle = `Kepada Yth. ${rawGuest} — The Wedding of ${groom} & ${bride}`;
        metaDesc = `Turut mengundang ${rawGuest} ke hari bahagia ${groom} & ${bride} (${eventDate}). Klik untuk membuka undangan, jadwal acara & RSVP.`;
      } else {
        metaTitle = `The Wedding of ${groom} & ${bride} — Undangan Pernikahan`;
        metaDesc = `Mengundang Bapak/Ibu/Saudara/i ke perayaan pernikahan ${groom} & ${bride} (${eventDate}).`;
      }
      metaImage = toAbsoluteUrl(baseOrigin, wedding.coverPhoto || '/uploads/nikah/fotobersama1.jpeg');
    } else if (pathname.startsWith('/adin')) {
      const p = bundle.adinda?.profile || {};
      metaTitle = `${p.name || 'Adinda Permatasiwi'} — Portofolio`;
      metaDesc = p.headline || p.tagline || 'Event & Partnership Specialist Portfolio.';
      metaImage = toAbsoluteUrl(baseOrigin, p.avatarUrl || '/uploads/adinda-avatar.jpg');
    } else if (pathname.startsWith('/ado')) {
      const p = bundle.rielEmptywork?.profile || bundle.ado?.profile || {};
      metaTitle = `${p.name || 'Mardonius Riel'} — Portofolio`;
      metaDesc = p.headline || p.tagline || 'Onsite Network Engineer Portfolio.';
      metaImage = toAbsoluteUrl(baseOrigin, p.avatarUrl || '/uploads/riel-avatar.jpg');
    } else if (pathname.startsWith('/date')) {
      const dSeo = bundle.dateInvite?.seo || {};
      metaTitle = dSeo.ogTitle || dSeo.tabTitle || 'Psst... ada pertanyaan buat kamu 💙';
      metaDesc = dSeo.ogDescription || 'Coba buka bentar deh, ada sesuatu yang pengen aku tanyain 🥺✨';
    } else if (pathname.startsWith('/admin')) {
      metaTitle = 'CMS Admin — Ado & Adinda';
      metaDesc = 'Dashboard manajemen portofolio dan undangan nikah.';
    }

    const canonicalUrl = `${baseOrigin}${req.originalUrl || req.path || '/'}`;
    const injectedHead = [
      `<title>${escapeHtml(metaTitle)}</title>`,
      `<meta name="description" content="${escapeHtml(metaDesc)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${escapeHtml(`${groom} & ${bride}`)}" />`,
      `<meta property="og:title" content="${escapeHtml(metaTitle)}" />`,
      `<meta property="og:description" content="${escapeHtml(metaDesc)}" />`,
      `<meta property="og:image" content="${escapeHtml(metaImage)}" />`,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${escapeHtml(metaTitle)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(metaDesc)}" />`,
      `<meta name="twitter:image" content="${escapeHtml(metaImage)}" />`,
    ].join('\n    ');

    const rendered = htmlTemplate.replace('<title>Mardonius Riel</title>', injectedHead);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.send(rendered);
  } catch (err) {
    res.sendFile(path.join(distPath, 'index.html'));
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Portfolio & /admin server running on port ${PORT}`));
