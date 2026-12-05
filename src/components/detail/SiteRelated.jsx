import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import CityNetwork from './CityNetwork'
import PlaceGuides from './PlaceGuides'
import { destinations } from '../../data/destinations'
import { fleet } from '../../data/fleet'
import { packages } from '../../data/packages'
import { routes, fromRate } from '../../data/routes'
import SectionHeading from '../ui/SectionHeading'

/** Three related destination cards — used inside vehicle, seater and service pages. */
export function relatedDestinations(excludeId) {
  return destinations
    .filter((d) => d.id !== excludeId)
    .slice(0, 3)
    .map((d) => ({
      to: `/destinations/${d.id}`,
      kicker: d.category,
      title: d.name,
      text: d.text,
    }))
}

/**
 * Related destinations, fleet and tour packages, plus the city network.
 * Drop this on listing pages (blog, contact, packages, routes) so every
 * page still connects to the rest of the site.
 */
export default function SiteRelated({ showCities = true, heading = true, hideDests = false, hideFleet = false, hideTours = false, hideRoutes = false }) {
  const destItems = destinations.slice(0, 8).map((d) => ({
    to: `/destinations/${d.id}`,
    kicker: d.category,
    title: d.name,
    text: `${d.duration} · ~${d.distanceKm} km from Pune`,
  }))
  const tours = packages.slice(0, 6).map((p) => ({
    to: `/tour-packages/${p.id}`,
    kicker: p.days,
    title: p.title,
    text: p.overview,
  }))
  const routeList = routes.filter((r) => r.page).slice(0, 8)

  return (
    <>
      <section className="section bg-white">
        <div className="container-x space-y-14">
          {heading && (
            <SectionHeading
              eyebrow="Keep exploring"
              title="Related places, vehicles and tours"
              text="Open any of these next — every page links back to the others so you can compare a city, a vehicle and a package before you enquire."
            />
          )}

          {!hideDests && (
            <div>
              <h3 className="text-xl font-semibold sm:text-2xl">Popular places from Pune</h3>
              <div className="mt-5">
                <PlaceGuides items={destItems} title="" columns={3} />
              </div>
            </div>
          )}

          {!hideFleet && (
          <div>
            <h3 className="text-xl font-semibold sm:text-2xl">Our vehicles</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {fleet.map((v) => (
                <li key={v.id}>
                  <Link
                    to={`/fleet/${v.id}`}
                    className="flex h-full items-center justify-between gap-3 rounded-2xl border border-emerald/10 bg-ivory px-5 py-4 font-semibold transition hover:border-emerald hover:bg-white"
                  >
                    <span>
                      {v.name}
                      <span className="mt-0.5 block text-xs font-normal text-emerald/60">{v.seats} · {fromRate(v.id)}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-amber" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          )}

          {!hideTours && (
          <div>
            <h3 className="text-xl font-semibold sm:text-2xl">Tour packages</h3>
            <div className="mt-5">
              <PlaceGuides items={tours} title="" columns={3} />
            </div>
          </div>
          )}

          {!hideRoutes && (
          <div>
            <h3 className="text-xl font-semibold sm:text-2xl">Pune routes</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {routeList.map((r) => (
                <li key={r.id}>
                  <Link
                    to={`/routes/${r.id}`}
                    className="flex h-full items-center justify-between gap-3 rounded-2xl border border-emerald/10 bg-ivory px-5 py-4 font-semibold transition hover:border-emerald hover:bg-white"
                  >
                    <span>
                      Pune → {r.to}
                      <span className="mt-0.5 block text-xs font-normal text-emerald/60">~{r.km} km · {r.time}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-amber" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          )}
        </div>
      </section>
      {showCities && <CityNetwork />}
    </>
  )
}
