// Ayush Travels enquiry API.
// POST /api/enquiry → validates, appends to data/enquiries.jsonl (backup log)
// and emails the enquiry to the business via SMTP.
// If ../dist exists it also serves the built website with SPA fallback,
// so the whole site can run as a single Node app on a VPS.
import express from 'express'
import nodemailer from 'nodemailer'
import { appendFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

try {
  process.loadEnvFile(new URL('.env', import.meta.url))
} catch {
  // No .env file — rely on real environment variables.
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = Number(process.env.PORT) || 8787
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)
const DATA_DIR = path.join(__dirname, 'data')
const DIST_DIR = path.join(__dirname, '..', 'dist')

const mailer =
  process.env.SMTP_HOST && process.env.SMTP_USER
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 465,
        secure: (Number(process.env.SMTP_PORT) || 465) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      })
    : null

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(express.json({ limit: '20kb' }))

// Basic security headers.
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
  })
  next()
})

// CORS only for the configured site origins (needed when the API is on another host).
app.use('/api', (req, res, next) => {
  const origin = req.headers.origin
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.set({ 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' })
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

// Simple in-memory rate limit: 5 enquiries per IP per 10 minutes.
const hits = new Map()
function rateLimit(req, res, next) {
  const now = Date.now()
  const windowMs = 10 * 60 * 1000
  const list = (hits.get(req.ip) || []).filter((t) => now - t < windowMs)
  if (list.length >= 5) return res.status(429).json({ error: 'Too many requests, please try again later or call us' })
  list.push(now)
  hits.set(req.ip, list)
  next()
}
setInterval(() => hits.clear(), 60 * 60 * 1000).unref()

const FIELDS = {
  name: 80, phone: 15, email: 120, service: 80, pickup: 120, destination: 160,
  date: 10, returnDate: 10, passengers: 4, vehicle: 80, message: 1500,
}

function clean(body) {
  const out = {}
  for (const [key, max] of Object.entries(FIELDS)) {
    const v = body?.[key]
    if (v == null || v === '') continue
    out[key] = String(v).replace(/[\u0000-\u0008\u000B-\u001F]/g, '').trim().slice(0, max)
  }
  return out
}

function validate(e) {
  if (!e.name || e.name.length < 2) return 'Name is required'
  if (!/^[6-9]\d{9}$/.test(e.phone || '')) return 'A valid 10-digit mobile number is required'
  if (e.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) return 'Email address is not valid'
  if (e.date && !/^\d{4}-\d{2}-\d{2}$/.test(e.date)) return 'Travel date is not valid'
  if (e.passengers && !/^\d{1,3}$/.test(e.passengers)) return 'Passengers must be a number'
  return null
}

const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

app.get('/api/health', (req, res) => res.json({ ok: true, email: Boolean(mailer) }))

app.post('/api/enquiry', rateLimit, async (req, res) => {
  if (req.body?.company) return res.json({ ok: true }) // honeypot
  const enquiry = clean(req.body)
  const error = validate(enquiry)
  if (error) return res.status(400).json({ error })

  const record = { receivedAt: new Date().toISOString(), ...enquiry }
  try {
    await mkdir(DATA_DIR, { recursive: true })
    await appendFile(path.join(DATA_DIR, 'enquiries.jsonl'), JSON.stringify(record) + '\n')
  } catch (err) {
    console.error('Could not write enquiry log', err)
  }

  if (!mailer) {
    console.warn('SMTP not configured — enquiry saved to log only')
    return res.json({ ok: true })
  }

  const rows = Object.entries(enquiry)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#252019;font-weight:600">${k}</td><td style="padding:6px 12px">${escapeHtml(v)}</td></tr>`)
    .join('')
  try {
    await mailer.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.MAIL_TO || process.env.SMTP_USER,
      replyTo: enquiry.email || undefined,
      subject: `New trip enquiry — ${enquiry.name} (${enquiry.destination || enquiry.service || 'general'})`,
      text: Object.entries(enquiry).map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<h2 style="color:#252019">New enquiry from the website</h2><table>${rows}</table>`,
    })
    res.json({ ok: true })
  } catch (err) {
    console.error('Email failed', err)
    res.status(502).json({ error: 'Email could not be sent' })
  }
})

// Optional: serve the built frontend from ../dist with React Router fallback.
if (existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR, { maxAge: '1y', index: false, setHeaders: (res, file) => file.endsWith('.html') && res.set('Cache-Control', 'no-cache') }))
  app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile(path.join(DIST_DIR, 'index.html'), { headers: { 'Cache-Control': 'no-cache' } }))
}

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }))

app.listen(PORT, () => console.log(`Ayush Travels server on http://localhost:${PORT} (email ${mailer ? 'on' : 'off'})`))
