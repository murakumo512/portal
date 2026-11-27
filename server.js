const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.set('trust proxy', 1);
app.use(cors());
app.use(express.json({ limit: '50mb' }));

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
app.use('/uploads', express.static(uploadDir));

const mongoUri = process.env.MONGO_URI || 'mongodb://portfolio_mongodb:27017/portfolio_nosql';
mongoose.connect(mongoUri)
  .then(() => console.log('Connected to MongoDB NoSQL'))
  .catch(err => console.error('MongoDB connection error:', err));

const PortfolioSchema = new mongoose.Schema({
  key: { type: String, unique: true, required: true },
  data: mongoose.Schema.Types.Mixed
}, { strict: false, timestamps: true });

const PortfolioDoc = mongoose.model('PortfolioDoc', PortfolioSchema);

// GET endpoint (supports /api/portfolio/:key)
app.get('/api/portfolio/:key', async (req, res) => {
  try {
    const doc = await PortfolioDoc.findOne({ key: req.params.key });
    res.json(doc ? doc.data : {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT endpoint (supports /api/portfolio/:key)
app.put('/api/portfolio/:key', async (req, res) => {
  try {
    const doc = await PortfolioDoc.findOneAndUpdate(
      { key: req.params.key },
      { key: req.params.key, data: req.body },
      { upsert: true, new: true }
    );
    res.json(doc.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Date responses endpoints (stores /date submissions in MongoDB under key 'date_responses')
app.get('/api/date-responses', async (req, res) => {
  try {
    const doc = await PortfolioDoc.findOne({ key: 'date_responses' }).lean();
    res.json(Array.isArray(doc?.data) ? doc.data : []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/date-responses', async (req, res) => {
  try {
    const entry = {
      id: `date_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      date: String(req.body?.date || ''),
      dateReadable: String(req.body?.dateReadable || ''),
      time: String(req.body?.time || ''),
      activity: String(req.body?.activity || ''),
      note: String(req.body?.note || ''),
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

app.delete('/api/date-responses/:id', async (req, res) => {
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

// Upload endpoint
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'))
});
const upload = multer({ storage });

app.post('/api/upload', upload.array('photos', 15), (req, res) => {
  const urls = (req.files || []).map(f => ({
    id: String(Date.now() + Math.random()),
    url: `/uploads/${f.filename}`,
    caption: f.originalname
  }));
  res.json({ uploaded: urls });
});

// Static assets (index: false so / also receives dynamic OpenGraph meta tags)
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

// SPA fallback + Dynamic OpenGraph Meta Tags for WhatsApp / Social Previews (/nikah?to=NamaTamu, /ado, /adin, /date, /)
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
    let metaImage = toAbsoluteUrl(baseOrigin, portalSeo.ogImage || bundle.portal?.avatars?.groomPhoto || bundle.rielEmptywork?.profile?.avatarUrl || '/uploads/riel-avatar.jpg');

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
      `<meta name="twitter:image" content="${escapeHtml(metaImage)}" />`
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
