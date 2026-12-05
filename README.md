# Ayush Travels — Website

Travel agency website for **Ayush Travels, Kothrud, Pune** (bus, mini bus, Force Urbania, tempo traveller rental, tour packages).
Designed & developed by **[OrisunSoft](https://www.orisunsoft.com/)**.

- React 19 + Vite 6, Tailwind CSS 4, Framer Motion, GSAP (ScrollTrigger), React Router 7, React Hook Form, Lucide icons
- 72 pages (11 main pages + 61 data-driven detail pages), fully responsive, reduced-motion aware
- Optional Node/Express enquiry API (emails enquiries and keeps a backup log)

---

## 1. Quick start

Requirements: **Node.js 20+** and npm.

```bash
npm install
cp .env.example .env        # then edit the values
npm run dev                 # http://localhost:5173
```

Production build:

```bash
npm run build               # outputs to dist/
npm run preview             # test the build at http://localhost:4173
```

## 2. Pages (72)

| Section | URL pattern | Count | Data file |
|---|---|---|---|
| Home, Destinations, Tour Packages, Bus Services, Routes & Fares, About, Contact, Enquiry, Privacy, Terms, 404 | `/`, `/destinations` … | 11 | — |
| Vehicles | `/fleet/:id` | 4 | `src/data/fleet.js` → `fleet` |
| Seater options | `/rent/:slug` | 6 | `src/data/fleet.js` → `seaters` |
| Services | `/services/:id` | 8 | `src/data/fleet.js` → `services` |
| Tour packages | `/tour-packages/:id` | 16 | `src/data/packages.js` |
| Destinations | `/destinations/:id` | 9 | `src/data/destinations.js` |
| Routes from Pune | `/routes/:id` | 10 | `src/data/routes.js` (`page: true`) |
| Areas in Pune | `/areas/:id` | 8 | `src/data/areas.js` |

Adding an entry to a data file automatically creates its page and adds it to menus, footer and related links.
Keep the total at or under 70 pages.

## 3. Editing content (admin)

All business content lives in `src/data/` — no component changes needed:

- **Phone, WhatsApp, email, Google profile, social links** → `.env` (see below)
- **Vehicles / seats / services** → `src/data/fleet.js`
- **Tour packages & itineraries** → `src/data/packages.js`
- **Destinations** → `src/data/destinations.js`
- **Routes and fares** → `src/data/routes.js`
- **FAQs** → `src/data/faqs.js`

### Fares (rate chart)
The per-km outstation tariff lives in `src/data/routes.js` → `rateChart` (one row per seater, linked to the `/rent/...` pages):

```js
{ slug: '17-seater-tempo-traveller', vehicleId: 'tempo', label: '17 Seater Tempo Traveller', seats: '17 + 1 pushback', nonAc: 22, ac: 25, allowance: '₹400–₹500' }
```

- Use `nonAc` / `ac` (₹ per km) or `range: [min, max]`; set to `null` to show “On request”.
- `minKmPerDay` (300) drives the “Min 300 km / day” column and route estimates.
- `fareRules` holds the rules shown under the chart (tolls, advance, driver food…).
- Update `faresUpdatedOn` whenever you change rates.

The current rates follow the Pune market tariff published by Shree Travels (fare card 04/02/2026). **Confirm or adjust them to Ayush Travels' own rates before going live.**
Rates appear on the Routes & Fares page, every vehicle and seater page, fleet cards and route pages (estimated round-trip fare). Tour package prices stay “On request”.

## 4. Environment variables

Frontend (`.env`, values are **public** — bundled into the site; never put passwords here):

| Variable | Purpose |
|---|---|
| `VITE_PHONE` | 10-digit phone number for click-to-call (default `8999229320`) |
| `VITE_WHATSAPP` | WhatsApp number with country code (default `918999229320`) |
| `VITE_EMAIL` | Public contact email (hidden if empty) |
| `VITE_GOOGLE_BUSINESS_URL` | Google Business Profile link |
| `VITE_INSTAGRAM_URL`, `VITE_FACEBOOK_URL`, `VITE_YOUTUBE_URL` | Social icons (hidden if empty) |
| `VITE_ENQUIRY_API` | Enquiry endpoint, e.g. `/api/enquiry`. **Empty = forms send via WhatsApp** |

Backend (`server/.env`, **private**, never commit) — see `server/.env.example`:
`PORT`, `ALLOWED_ORIGINS`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`.

## 5. How enquiries work

1. Visitor fills the enquiry/contact form (validated with React Hook Form; honeypot against spam).
2. If `VITE_ENQUIRY_API` is set, the form posts to the Express server, which validates again, rate-limits (5 per IP / 10 min), appends the enquiry to `server/data/enquiries.jsonl` and emails it to `MAIL_TO`.
3. If no API is configured — or sending fails — WhatsApp opens with all trip details pre-filled.

No ticket booking, seat availability or online payment is offered on the website; bookings are confirmed directly by Ayush Travels.

Run the API locally:

```bash
cd server && npm install && cp .env.example .env && npm start   # http://localhost:8787
```

During `npm run dev`, Vite proxies `/api` to `localhost:8787`.

## 6. Deployment

The frontend is a static site (`dist/`). All configs for React Router fallback are included.

### Option A — Vercel or Netlify (static, simplest)
1. Push the repo to GitHub.
2. Import it in Vercel/Netlify. Build command `npm run build`, output `dist`. (`vercel.json` / `netlify.toml` are included.)
3. Add the `VITE_*` environment variables in the dashboard.
4. Leave `VITE_ENQUIRY_API` empty to use WhatsApp enquiries, or point it at the API from option C.
5. Add your custom domain in the dashboard and update DNS; HTTPS is issued automatically.

### Option B — Hostinger / cPanel (Apache shared hosting)
1. `npm run build` locally.
2. Upload the **contents** of `dist/` to `public_html/` (includes `.htaccess` for HTTPS redirect, SPA fallback and caching).
3. Enable SSL for the domain in the hosting panel.

### Option C — VPS (static site + email enquiries)
```bash
git clone <repo> /var/www/ayush-travels && cd /var/www/ayush-travels
npm ci && npm run build
cd server && npm ci && cp .env.example .env   # fill SMTP + ALLOWED_ORIGINS
npx pm2 start index.js --name ayush-travels && npx pm2 save
```
Use `deploy/nginx.conf` (serves `dist/`, proxies `/api`), then `sudo certbot --nginx -d your-domain.com -d www.your-domain.com` for HTTPS.
Set `VITE_ENQUIRY_API=/api/enquiry` before building.
The Node server can also serve `dist/` by itself (with SPA fallback) if you'd rather not use Nginx.

### Backups
There is no database. Enquiries are emailed and also appended to `server/data/enquiries.jsonl`. Back this file up regularly, e.g. a daily cron:
```bash
0 2 * * * cp /var/www/ayush-travels/server/data/enquiries.jsonl /backups/enquiries-$(date +\%F).jsonl
```

## 7. Project structure

```
public/            images (WebP), hero video (MP4 + WebM), .htaccess, _redirects
src/
  components/      layout (Navbar, MegaMenu, Footer, PageHero), home sections, detail template, ui kit
  data/            all editable content (site, fleet, packages, destinations, routes, areas, faqs)
  pages/           main pages + Details.jsx (7 templates for the 61 detail pages)
  index.css        Tailwind theme tokens (brand colours, fonts)
server/            Express enquiry API
deploy/nginx.conf  VPS config
assets-source/     original poster and video (not deployed)
```

## 8. Design system

Brand colours are Tailwind theme tokens in `src/index.css` (Tailwind's default palette is disabled so only these can be used):

| Token | Hex | Use |
|---|---|---|
| `emerald` | `#123C35` | Primary, header, footer |
| `ivory` | `#F6F2E9` | Backgrounds |
| `lime` | `#C8F36A` | Buttons, highlights, active states |
| `amber` | `#D49A55` | Premium accents |
| `white` | `#FFFFFF` | Text and contrast |

Fonts: Fraunces (headings) and Plus Jakarta Sans (body) from Google Fonts.

## 9. Assets & credits

- Hero video: `assets-source/bus_coming_down_road_demo.mp4`, watermark removed, seamless loop, upscaled and sharpened to `public/videos/hero-1080.*` (desktop) and `hero-720.*` (phones), MP4 + WebM, audio removed, poster `public/images/hero-poster.webp`.
- Logo is cropped from the official Ayush Travels poster.
- Vehicle photos (bus, mini bus, Force Urbania, tempo traveller) were generated with Gemini via Figma; full-size originals are in `assets-source/fleet-ai/` and the Figma file "Ayush Travels – Fleet images". Replace them with real photos of your vehicles any time (same filenames: `public/images/fleet-<id>.webp` 1200×900 + `-sm` 600×450).
- Destination and temple photos (`public/images/destinations/`, `public/images/temples/`): Wikimedia Commons (CC BY / CC BY-SA / CC0). Authors and licences are listed on the Terms page and in `src/data/imageCredits.json`. Replace them with your own photos any time (same filenames, 1200×800 + 600×400 `-sm` WebP).
