import { Link, useLocation } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import Img from '../ui/Img'
import SectionHeading from '../ui/SectionHeading'
import { networkCities, cityByPath } from '../../data/cities'

/**
 * Every city on the website, each linking to its own page.
 * Used on home, destination, route and area pages so places stay connected.
 */
export default function CityNetwork({ heading = true, className = '' }) {
  const { pathname } = useLocation()
  const current = cityByPath(pathname)
  const cities = networkCities()

  return (
    <section className={`section bg-ivory ${className}`.trim()} id="cities">
      <div className="container-x">
        {heading && (
          <SectionHeading
            eyebrow="Our network"
            title="Every city on this website, connected"
            text="Open any place for the full guide, route and vehicle options. Each city page also links back to all the others."
          />
        )}
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cities.map((c) => {
            const active = current?.id === c.id
            return (
              <li key={c.id}>
                <Link
                  to={c.to}
                  aria-current={active ? 'page' : undefined}
                  className={`group flex h-full overflow-hidden rounded-[1.25rem] bg-white shadow-[var(--shadow-soft)] ring-1 transition ${
                    active ? 'ring-2 ring-amber' : 'ring-emerald/10 hover:-translate-y-0.5 hover:ring-emerald'
                  }`}
                >
                  <div className="relative w-24 shrink-0 sm:w-28">
                    <Img src={c.image} alt="" className="size-full object-cover" width={240} height={180} />
                  </div>
                  <span className="flex min-w-0 flex-1 flex-col justify-center p-4">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-amber uppercase">
                      <MapPin className="size-3" aria-hidden /> {c.type}
                    </span>
                    <span className="mt-1 font-display text-lg leading-tight font-semibold text-emerald">{c.name}</span>
                    <span className="mt-1 text-xs text-emerald/60">{c.meta}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
