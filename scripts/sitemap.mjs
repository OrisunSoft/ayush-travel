// Writes public/sitemap.xml from the page data, so every page is listed for Google.
// Runs automatically before `npm run build`.
import { writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const SITE = 'https://ayushtravel.com'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const load = (p) => vite.ssrLoadModule(p)
  const { destinations } = await load('/src/data/destinations.js')
  const { packages } = await load('/src/data/packages.js')
  const { fleet, seaters, services } = await load('/src/data/fleet.js')
  const { routes } = await load('/src/data/routes.js')
  const { areas } = await load('/src/data/areas.js')
  const { posts } = await load('/src/data/blog.js')

  const pages = [
    ['/', '1.0'],
    ['/bus-services', '0.9'],
    ['/tour-packages', '0.9'],
    ['/destinations', '0.9'],
    ['/routes-fares', '0.9'],
    ['/enquiry', '0.8'],
    ['/contact', '0.8'],
    ['/about', '0.7'],
    ['/blog', '0.6'],
    ...fleet.map((v) => [`/fleet/${v.id}`, '0.8']),
    ...seaters.map((s) => [`/rent/${s.slug}`, '0.8']),
    ...services.map((s) => [`/services/${s.id}`, '0.8']),
    ...packages.map((p) => [`/tour-packages/${p.id}`, '0.8']),
    ...destinations.map((d) => [`/destinations/${d.id}`, '0.7']),
    ...routes.filter((r) => r.page).map((r) => [`/routes/${r.id}`, '0.7']),
    ...areas.map((a) => [`/areas/${a.id}`, '0.6']),
    ...posts.map((p) => [`/blog/${p.slug}`, '0.5']),
    ['/privacy-policy', '0.2'],
    ['/terms', '0.2'],
  ]

  const today = new Date().toISOString().slice(0, 10)
  const body = pages
    .map(([path, priority]) => `  <url><loc>${SITE}${path}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`)
    .join('\n')
  writeFileSync(
    new URL('../public/sitemap.xml', import.meta.url),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
  )
  console.log(`sitemap.xml: ${pages.length} pages`)
} finally {
  await vite.close()
}
