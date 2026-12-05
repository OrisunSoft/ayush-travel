import { destinations } from './destinations'
import { routes } from './routes'

/** Pune hub — every outstation city on the site connects back here. */
export const puneHub = {
  id: 'pune',
  name: 'Pune',
  region: 'Kothrud head office',
  type: 'Hub',
  to: '/areas/kothrud',
  meta: 'Head office',
  image: '/images/fleet-lineup.webp',
  text: 'Doorstep pick-up across Pune and PCMC for every city we list on this website.',
}

/**
 * Every city / place that has its own page on the site.
 * Destination pages are preferred; route-only cities (if any) are added after.
 */
export function networkCities() {
  const fromDest = destinations.map((d) => ({
    id: d.id,
    name: d.name,
    region: d.region,
    type: d.category,
    to: `/destinations/${d.id}`,
    routeTo: routes.find((r) => r.id === `pune-to-${d.id}`)?.page ? `/routes/pune-to-${d.id}` : null,
    meta: `~${d.distanceKm} km · ${d.duration}`,
    km: d.distanceKm,
    image: d.image,
    text: d.text,
  }))

  const covered = new Set(fromDest.map((c) => c.id))
  const extraRoutes = routes
    .filter((r) => r.page)
    .filter((r) => {
      const slug = r.id.replace(/^pune-to-/, '').replace(/^pune-/, '')
      if (covered.has(slug)) return false
      if (fromDest.some((c) => r.id === `pune-to-${c.id}` || r.id.endsWith(c.id))) return false
      if (r.type === 'Airport') return false
      const label = r.to.toLowerCase()
      if (label.includes('ellora') && covered.has('ellora')) return false
      if (label.includes('mumbai') && covered.has('mumbai')) return false
      return true
    })
    .map((r) => ({
      id: r.id,
      name: r.to,
      region: r.via,
      type: r.type,
      to: `/routes/${r.id}`,
      routeTo: `/routes/${r.id}`,
      meta: `~${r.km} km · ${r.time}`,
      km: r.km,
      image: '/images/hero-poster.webp',
      text: r.text,
    }))

  return [puneHub, ...fromDest, ...extraRoutes]
}

export function cityByPath(pathname) {
  return networkCities().find((c) => pathname === c.to || pathname.startsWith(`${c.to}/`))
}
