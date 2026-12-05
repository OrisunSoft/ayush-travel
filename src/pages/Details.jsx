import { Link, useParams } from 'react-router-dom'
import { CalendarDays, Clock, MapPin, Route as RouteIcon } from 'lucide-react'
import DetailLayout, { Block, CheckList } from '../components/detail/DetailLayout'
import { DestinationCard, FleetCard, PackageCard } from '../components/ui/Cards'
import Img from '../components/ui/Img'
import ServiceIcon from '../components/ui/ServiceIcon'
import { fleet, seaters, services } from '../data/fleet'
import { packages } from '../data/packages'
import { destinations } from '../data/destinations'
import { routes, rateChart, rateText, minDayText, minKmPerDay, fromRate, rateFor as seatRate } from '../data/routes'
import { packageGuides, routeGuides, serviceGuides } from '../data/guides'
import { areas } from '../data/areas'
import { faqs } from '../data/faqs'
import { site } from '../data/site'
import PlaceGuides from '../components/detail/PlaceGuides'
import { relatedDestinations } from '../components/detail/SiteRelated'
import NotFound from './NotFound'

const vehicleById = Object.fromEntries(fleet.map((v) => [v.id, v]))
const routePages = routes.filter((r) => r.page)
const q = (k, v) => `?${k}=${encodeURIComponent(v)}`

const packageIncludes = [
  'Chauffeur-driven vehicle from Pune, sized to your group',
  'Doorstep pick-up and drop in Pune and PCMC',
  'Fuel for the kilometres in the quote',
  'Driver for the itinerary on this page (or the version we agree with you)',
]
const packageExcludes = [
  'Hotels, meals and temple / monument tickets unless quoted separately',
  'Toll, parking, state tax and inter-state permits (listed in the quote)',
  'Driver allowance on overnight and multi-day tours',
  'Extra sightseeing or night driving not in the confirmed plan',
]

function Prose({ children }) {
  return <div className="space-y-4 text-lg leading-relaxed text-emerald/80">{children}</div>
}

function PhotoGallery({ photos, name }) {
  if (!photos?.length) return null
  return (
    <Block title={`${name} photos`}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((p) => (
          <li key={p.src} className="overflow-hidden rounded-2xl bg-ivory shadow-[var(--shadow-soft)]">
            <img
              src={p.src.replace('.webp', '-sm.webp')}
              srcSet={`${p.src.replace('.webp', '-sm.webp')} 600w, ${p.src} 1200w`}
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 50vw"
              alt={p.alt}
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </li>
        ))}
      </ul>
    </Block>
  )
}

function VehicleGrid({ ids }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {ids.map((id) => (
        <FleetCard key={id} v={vehicleById[id]} />
      ))}
    </div>
  )
}

/** Lowest-rate estimate for a same-day return trip (minimum km/day applies), excluding toll, parking and driver allowance. */
function roundTrip(row, km) {
  const rate = row.range ? row.range[0] : row.nonAc || row.ac
  if (!rate) return 'On request'
  const total = Math.max(km * 2, minKmPerDay) * rate
  return `₹${total.toLocaleString('en-IN')}${row.range ? '+' : ''}`
}

/* ---------------- /fleet/:id ---------------- */
export function VehiclePage() {
  const v = vehicleById[useParams().id]
  if (!v) return <NotFound />
  const options = seaters.filter((s) => s.vehicleId === v.id)
  return (
    <DetailLayout
      crumb={v.name}
      title={`${v.name} on Rent in Pune`}
      text={`${v.seats} · ${v.bestFor}`}
      image={v.image}
      facts={[['Seating', v.seats], ['Trips', 'Local & outstation'], ['Pick-up', site.area], ['Rate', fromRate(v.id)]]}
      waMessage={`Hello ${site.name}, I want to book a ${v.name} (${v.seats}). Date: ___ , From: ___ , To: ___`}
      enquiryQuery={q('vehicle', v.name)}
      faqs={faqs.vehicle(v.name)}
      related={[...options.map((s) => ({ to: `/rent/${s.slug}`, label: s.title, meta: `${s.seats} seats` })), ...fleet.filter((o) => o.id !== v.id).map((o) => ({ to: `/fleet/${o.id}`, label: `${o.name} on rent`, meta: o.seats }))]}
      relatedTitle="Seating options & other vehicles"
      connectSite
      siteRelated={{ hideFleet: true }}
      showCities
    >
      <Block eyebrow="Overview" title={`Hire a ${v.name} with driver`}>
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-center">
          <Prose>
            {(v.guide || [v.intro]).map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </Prose>
          <img src={v.image} alt={`Ayush Travels ${v.name}`} width="1200" height="900" className="w-full rounded-[var(--radius-card)] object-cover object-center shadow-[var(--shadow-soft)]" />
        </div>
      </Block>
      <PhotoGallery photos={v.photos} name={v.name} />
      {v.features && (
        <Block title="What this vehicle offers">
          <CheckList items={v.features} />
        </Block>
      )}
      {v.chooseWhen && (
        <Block title="When to choose this vehicle">
          <p className="leading-relaxed text-emerald/80">{v.chooseWhen}</p>
        </Block>
      )}
      <Block title="Ideal for">
        <CheckList items={v.idealFor} />
      </Block>
      <Block title="Popular trips in this vehicle">
        <PlaceGuides items={relatedDestinations()} />
      </Block>
      {options.length > 0 && (
        <Block title="Choose your seating">
          <div className="grid gap-4 sm:grid-cols-2">
            {options.map((s) => (
              <Link key={s.slug} to={`/rent/${s.slug}`} className="group rounded-[var(--radius-card)] border border-emerald/10 bg-white p-6 transition hover:border-emerald hover:shadow-[var(--shadow-soft)]">
                <span className="font-display text-4xl font-semibold text-amber">{s.seats}</span>
                <span className="ml-2 text-sm font-semibold">seats</span>
                <p className="mt-3 font-semibold group-hover:text-emerald">{s.title}</p>
                <p className="mt-1 text-sm text-emerald/70">{s.text}</p>
              </Link>
            ))}
          </div>
        </Block>
      )}
    </DetailLayout>
  )
}

/* ---------------- /rent/:slug ---------------- */
export function SeaterPage() {
  const s = seaters.find((x) => x.slug === useParams().slug)
  if (!s) return <NotFound />
  const v = vehicleById[s.vehicleId]
  const fits = packages.filter((p) => p.vehicles.includes(v.name)).slice(0, 4)
  return (
    <DetailLayout
      crumb={`${s.seats} Seater ${v.name}`}
      title={`${s.title} in Pune`}
      text={s.text}
      image={v.image}
      facts={[['Seats', `${s.seats} passengers`], ['Rate', rateText(seatRate(s.slug))], [`Min ${minKmPerDay} km/day`, minDayText(seatRate(s.slug))]]}
      waMessage={`Hello ${site.name}, I need a ${s.seats} seater ${v.name}. Date: ___ , From: ___ , To: ___`}
      enquiryQuery={q('vehicle', v.name)}
      faqs={faqs.vehicle(`${s.seats} seater ${v.name}`)}
      related={seaters.filter((o) => o.slug !== s.slug).map((o) => ({ to: `/rent/${o.slug}`, label: o.title, meta: `${o.seats} seats` }))}
      relatedTitle="Other seating options"
      connectSite
      siteRelated={{ hideFleet: true }}
      showCities
    >
      <Block eyebrow={`${s.seats} seats`} title={`Why choose a ${s.seats} seater ${v.name}?`}>
        <Prose>
          {(s.guide || [`${s.text} ${v.intro}`]).map((p) => (
            <p key={p.slice(0, 48)}>{p}</p>
          ))}
          <p>Every booking includes a driver and doorstep pick-up anywhere in Pune and PCMC. Tell us your route, dates and luggage and we will confirm the right vehicle. The fare is quoted per kilometre with a {minKmPerDay} km/day minimum — tolls, parking and permits are listed separately.</p>
        </Prose>
      </Block>
      {s.chooseWhen && (
        <Block title="When this seating is the right fit">
          <p className="leading-relaxed text-emerald/80">{s.chooseWhen}</p>
        </Block>
      )}
      <PhotoGallery photos={v.photos} name={v.name} />
      <Block title="Popular uses">
        <CheckList items={s.uses} />
      </Block>
      <Block title="Places groups visit in this vehicle">
        <PlaceGuides items={relatedDestinations()} />
      </Block>
      {fits.length > 0 && (
        <Block title={`Tours that suit a ${v.name}`}>
          <div className="grid gap-5 sm:grid-cols-2">
            {fits.map((p) => <PackageCard key={p.id} p={p} />)}
          </div>
        </Block>
      )}
    </DetailLayout>
  )
}

/* ---------------- /services/:id ---------------- */
export function ServicePage() {
  const s = services.find((x) => x.id === useParams().id)
  if (!s) return <NotFound />
  return (
    <DetailLayout
      crumb={s.title}
      title={`${s.title} in Pune`}
      text={s.text}
      image={s.image}
      facts={[['Service', s.title], ['Vehicles', `${s.vehicles.length} options`], ['Base', site.area]]}
      waMessage={`Hello ${site.name}, I'd like a quote for ${s.title.toLowerCase()}. Date: ___ , Group size: ___`}
      enquiryQuery={q('service', s.title)}
      faqs={faqs.service(s.title)}
      related={services.filter((o) => o.id !== s.id).map((o) => ({ to: `/services/${o.id}`, label: o.title }))}
      relatedTitle="Other services"
      connectSite
      showCities
    >
      <Block eyebrow="Service" title={s.title}>
        <div className="flex gap-5">
          <span className="hidden size-16 shrink-0 place-items-center rounded-2xl bg-emerald text-lime sm:grid">
            <ServiceIcon name={s.icon} className="size-8" />
          </span>
          <Prose>
            <p>{s.intro}</p>
            {[...(s.body || []), ...(serviceGuides[s.id] || [])].map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </Prose>
        </div>
      </Block>
      <Block title="What we arrange">
        <CheckList items={s.includes} />
      </Block>
      <Block title="Recommended vehicles">
        <VehicleGrid ids={s.vehicles} />
      </Block>
      <Block title="Places this service is used for">
        <PlaceGuides items={relatedDestinations()} />
      </Block>
      {s.packageType && (
        <Block title={`${s.packageType} tour packages`}>
          <div className="grid gap-5 sm:grid-cols-2">
            {packages.filter((p) => p.type === s.packageType).map((p) => <PackageCard key={p.id} p={p} />)}
          </div>
        </Block>
      )}
    </DetailLayout>
  )
}

/* ---------------- /tour-packages/:id ---------------- */
export function PackagePage() {
  const p = packages.find((x) => x.id === useParams().id)
  if (!p) return <NotFound />
  const dest = destinations.find((d) => d.id === p.destination)
  return (
    <DetailLayout
      crumb={p.title}
      title={p.title}
      text={p.overview}
      image={p.image}
      facts={[['Duration', p.days], ['Type', p.type], ['Starts from', 'Pune'], ['Price', 'On request']]}
      waMessage={`Hello ${site.name}, I'm interested in the "${p.title}" (${p.days}) package. Date: ___ , Group size: ___`}
      enquiryQuery={q('package', p.title)}
      faqs={faqs.tour(p.title)}
      related={packages.filter((o) => o.id !== p.id).map((o) => ({ to: `/tour-packages/${o.id}`, label: o.title, meta: o.days }))}
      relatedTitle="More tour packages"
      connectSite
      siteRelated={{ hideTours: true }}
      showCities
    >
      <Block eyebrow={p.days} title="Tour highlights">
        <CheckList items={p.highlights} />
      </Block>
      {p.gallery && (
        <Block title={`Temples on this yatra (${p.gallery.length})`}>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {p.gallery.map((g, i) => (
              <li key={g.name} className="group relative overflow-hidden rounded-2xl bg-emerald">
                <Img src={g.image} alt={`${g.name} temple, ${g.place}`} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 50vw" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald/90 via-emerald/10 to-transparent" />
                <span className="absolute top-2 left-2 grid size-7 place-items-center rounded-full bg-lime text-xs font-bold text-emerald">{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                  <p className="font-display text-base leading-tight font-semibold sm:text-lg">{g.name}</p>
                  <p className="text-xs text-white/75">{g.place}</p>
                </div>
              </li>
            ))}
          </ul>
        </Block>
      )}
      <Block eyebrow="From Pune" title="About this tour">
        <Prose>
          <p>{p.overview}</p>
          {(packageGuides[p.id]?.about || []).map((t) => <p key={t.slice(0, 48)}>{t}</p>)}
          <p>{p.detail || `We pick you up from home in Pune, keep the same driver for the full ${p.days.toLowerCase()}, and time temple or sightseeing stops so elders are not rushed. The plan below is a suggestion — we change the pace, add a halt or drop a stop when you ask.`}</p>
        </Prose>
      </Block>
      <Block title="Suggested itinerary">
        <ol className="relative space-y-6 border-l-2 border-dashed border-amber/50 pl-8">
          {p.itinerary.map((d) => (
            <li key={d.day} className="relative">
              <span className="absolute top-1 -left-[41px] size-5 rounded-full border-4 border-ivory bg-emerald" aria-hidden />
              <p className="text-sm font-bold tracking-wide text-amber uppercase">{d.day}</p>
              <p className="mt-1 leading-relaxed text-emerald/80">{d.plan}</p>
            </li>
          ))}
        </ol>
      </Block>
      {packageGuides[p.id]?.tips && (
        <Block title="Travel tips for this tour">
          <CheckList items={packageGuides[p.id].tips} cols={1} />
        </Block>
      )}
      <Block title="Good to know">
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-5"><dt className="text-xs font-semibold text-amber uppercase">Best time</dt><dd className="mt-1 font-semibold">{p.bestTime}</dd></div>
          <div className="rounded-2xl bg-white p-5"><dt className="text-xs font-semibold text-amber uppercase">Suggested vehicles</dt><dd className="mt-1 font-semibold">{p.vehicles.join(', ')}</dd></div>
        </dl>
      </Block>
      <Block title="Included in a typical quote">
        <CheckList items={p.includes || packageIncludes} />
      </Block>
      <Block title="Usually extra / not included">
        <CheckList items={p.excludes || packageExcludes} />
      </Block>
      {dest && (
        <Block title="About the destination">
          <div className="max-w-sm"><DestinationCard d={dest} /></div>
        </Block>
      )}
      <Block title="Related places & vehicles">
        <PlaceGuides items={dest?.related?.length ? dest.related : relatedDestinations(p.destination)} />
      </Block>
    </DetailLayout>
  )
}

/* ---------------- /destinations/:id ---------------- */
export function DestinationPage() {
  const d = destinations.find((x) => x.id === useParams().id)
  if (!d) return <NotFound />
  const tours = packages.filter((p) => p.destination === d.id)
  const route = routes.find((r) => r.id === `pune-to-${d.id}`)
  return (
    <DetailLayout
      crumb={d.name}
      title={`Pune to ${d.name}`}
      text={d.text}
      image={d.image}
      facts={[['Distance', `~${d.distanceKm} km`], ['Ideal trip', d.duration], ['Best time', d.bestTime.split(' ·')[0]], ['Category', d.category]]}
      waMessage={`Hello ${site.name}, I'm planning a trip to ${d.name}. Date: ___ , Group size: ___`}
      enquiryQuery={q('destination', d.name)}
      faqs={faqs.route(d.name)}
      related={destinations.filter((o) => o.id !== d.id).map((o) => ({ to: `/destinations/${o.id}`, label: o.name, meta: `~${o.distanceKm} km · ${o.category}` }))}
      relatedTitle="All other cities & places"
      connectSite
      siteRelated={{ hideDests: true }}
      showCities
    >
      <Block eyebrow={d.region} title={`Visit ${d.name}`}>
        <Img src={d.image} alt={d.name} sizes="(min-width: 1024px) 60vw, 100vw" eager className="aspect-[16/9] w-full rounded-[var(--radius-card)] object-cover" />
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[[RouteIcon, 'Distance', `~${d.distanceKm} km`], [Clock, 'Ideal trip', d.duration], [CalendarDays, 'Best time', d.bestTime.split(' ·')[0]]].map(([Icon, k, val]) => (
            <div key={k} className="rounded-2xl bg-white p-4">
              <Icon className="size-5 text-amber" aria-hidden />
              <p className="mt-2 text-xs text-emerald/60">{k}</p>
              <p className="text-sm font-semibold">{val}</p>
            </div>
          ))}
        </div>
      </Block>
      <Block title={`About ${d.name} from Pune`}>
        <Prose>
          {(d.guide || [d.text]).map((p) => <p key={p}>{p}</p>)}
        </Prose>
      </Block>
      {d.drive && (
        <Block title="The road from Pune">
          <Prose>{d.drive.map((p) => <p key={p}>{p}</p>)}</Prose>
        </Block>
      )}
      {d.dayPlan?.length > 0 && (
        <Block title="A typical day from Pune">
          <ol className="space-y-4">
            {d.dayPlan.map((row) => (
              <li key={row.time} className="grid gap-1 rounded-2xl bg-white p-5 sm:grid-cols-[7rem_1fr] sm:items-baseline">
                <span className="text-sm font-bold tracking-wide text-amber uppercase">{row.time}</span>
                <span className="leading-relaxed text-emerald/80">{row.plan}</span>
              </li>
            ))}
          </ol>
        </Block>
      )}
      <Block title="Places to see">
        <CheckList items={d.places} />
      </Block>
      {d.suitableFor && (
        <Block title="Who this trip suits">
          <CheckList items={d.suitableFor} />
        </Block>
      )}
      {d.vehicles && (
        <Block title="Suggested vehicles">
          <p className="mb-4 text-emerald/75">Most groups travelling to {d.name} book one of these with a driver from Pune.</p>
          <CheckList items={d.vehicles.map((name) => `${name} on rent from ${site.area}`)} />
        </Block>
      )}
      <Block title="Travel tip">
        <p className="rounded-2xl border-l-4 border-amber bg-white p-5 leading-relaxed text-emerald/80">{d.tip}</p>
      </Block>
      {d.related?.length > 0 && (
        <Block title="More places & trips from here">
          <PlaceGuides items={d.related} />
        </Block>
      )}
      {tours.length > 0 && (
        <Block title="Tour packages">
          <div className="grid gap-5 sm:grid-cols-2">{tours.map((p) => <PackageCard key={p.id} p={p} />)}</div>
        </Block>
      )}
      {route?.page && <p><Link to={`/routes/${route.id}`} className="font-semibold underline underline-offset-4">See the Pune → {route.to} route details</Link></p>}
    </DetailLayout>
  )
}

/* ---------------- /routes/:id ---------------- */
export function RoutePage() {
  const r = routePages.find((x) => x.id === useParams().id)
  if (!r) return <NotFound />
  const dest = destinations.find((d) => d.id === r.destination) || destinations.find((d) => r.id.endsWith(d.id))
  return (
    <DetailLayout
      crumb={`Pune → ${r.to}`}
      title={`Pune to ${r.to} Tempo Traveller, Urbania & Bus`}
      text={r.text}
      image={dest?.image || '/images/hero-poster.webp'}
      facts={[['Distance', `~${r.km} km`], ['Drive time', r.time], ['Via', r.via], ['Rates', fromRate('tempo')]]}
      waMessage={`Hello ${site.name}, please share a fare for Pune → ${r.to}. Date: ___ , Passengers: ___ , One-way / round trip: ___`}
      enquiryQuery={q('destination', r.to)}
      faqs={faqs.route(r.to)}
      related={routePages.filter((o) => o.id !== r.id).map((o) => ({ to: `/routes/${o.id}`, label: `Pune → ${o.to}`, meta: `~${o.km} km · ${o.time}` }))}
      relatedTitle="Pune to every other city"
      connectSite
      siteRelated={{ hideDests: true, hideRoutes: true }}
      showCities
    >
      <Block eyebrow={r.type} title={`Pune → ${r.to} at a glance`}>
        <Prose>
          <p>{r.text}</p>
          {r.detail && <p>{r.detail}</p>}
          {dest?.guide?.slice(0, 2).map((p) => <p key={p}>{p}</p>)}
          <p>One-way drop, same-day return and overnight stay can all be quoted. We pick up from your home in Pune or PCMC, stay with the group at the destination, and drop you back. Fare is kilometres × vehicle rate (minimum {minKmPerDay} km/day), with tolls and parking shown separately.</p>
        </Prose>
        <ol className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-0">
          {['Pune (pick-up)', ...r.stops].map((stop, i, arr) => (
            <li key={stop} className="flex items-center gap-3 sm:flex-1 sm:flex-col sm:text-center">
              <span className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${i === 0 || i === arr.length - 1 ? 'bg-emerald text-lime' : 'bg-white text-emerald'}`}>
                {i === 0 ? <MapPin className="size-4" aria-hidden /> : i}
              </span>
              <span className="text-sm font-medium">{stop}</span>
            </li>
          ))}
        </ol>
      </Block>
      {routeGuides[r.id] && (
        <>
          <Block eyebrow="Road guide" title={`Driving from Pune to ${r.to}`}>
            <Prose>
              {routeGuides[r.id].guide.map((t) => <p key={t.slice(0, 48)}>{t}</p>)}
            </Prose>
          </Block>
          <Block title="Before you travel">
            <CheckList items={routeGuides[r.id].tips} cols={1} />
          </Block>
        </>
      )}
      <Block title="Choose a vehicle for this route">
        <div className="relative overflow-x-auto rounded-[var(--radius-card)] bg-white">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="sr-only">Rates and estimated round-trip fare for Pune to {r.to}</caption>
            <thead className="bg-emerald text-white">
              <tr>
                <th scope="col" className="px-5 py-3">Vehicle</th>
                <th scope="col" className="px-5 py-3">Per km rate</th>
                <th scope="col" className="px-5 py-3">Est. round trip*</th>
              </tr>
            </thead>
            <tbody>
              {rateChart.map((row) => (
                <tr key={row.slug} className="border-t border-emerald/5">
                  <th scope="row" className="px-5 py-3"><Link to={`/rent/${row.slug}`} className="font-semibold hover:underline">{row.label}</Link></th>
                  <td className="px-5 py-3">{rateText(row)}</td>
                  <td className="px-5 py-3 font-semibold text-amber">{roundTrip(row, r.km)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-emerald/60">* Estimate = round-trip distance (minimum {minKmPerDay} km/day) × lowest per-km rate. Excludes toll, parking, state tax, permits and driver allowance. Multi-day trips are billed per day. Final fare is confirmed in your quote. <Link to="/routes-fares" className="font-semibold underline">Full rate chart</Link></p>
      </Block>
      {dest && (
        <Block title={`About ${dest.name}`}>
          <div className="max-w-sm"><DestinationCard d={dest} /></div>
        </Block>
      )}
      {(dest?.related?.length > 0) && (
        <Block title="Related places">
          <PlaceGuides items={dest.related} />
        </Block>
      )}
    </DetailLayout>
  )
}

/* ---------------- /areas/:id ---------------- */
export function AreaPage() {
  const a = areas.find((x) => x.id === useParams().id)
  if (!a) return <NotFound />
  return (
    <DetailLayout
      crumb={a.name}
      title={`Bus, Tempo Traveller & Urbania Rental in ${a.name}`}
      text={a.text}
      image="/images/fleet-lineup.webp"
      facts={[['Area', a.name], ['Vehicles', '12 to 25 seats'], ['Base', a.home ? 'Head office area' : site.area]]}
      waMessage={`Hello ${site.name}, I need a vehicle with pick-up from ${a.name}. Date: ___ , Group size: ___`}
      faqs={faqs.area(a.name)}
      related={areas.filter((o) => o.id !== a.id).map((o) => ({ to: `/areas/${o.id}`, label: o.name }))}
      relatedTitle="Other areas we serve"
      connectSite
      siteRelated={{ hideDests: true }}
      showCities
    >
      <Block eyebrow="Pick-up area" title={`Travel from ${a.name}`}>
        <Prose>
          {(a.guide || [a.text]).map((p) => <p key={p}>{p}</p>)}
          <p>Book a tempo traveller, Force Urbania, mini bus or bus with driver for local runs, airport transfers and outstation tours. Share the society, office gate or hotel name — the vehicle waits there, and the same chauffeur stays with you for the day.</p>
        </Prose>
      </Block>
      <Block title="Pick-up points we cover">
        <CheckList items={a.landmarks} />
      </Block>
      {a.related?.length > 0 && (
        <Block title={`Trips people book from ${a.name}`}>
          <PlaceGuides items={a.related} />
        </Block>
      )}
      <Block title="Popular trips from here">
        <div className="grid gap-3 sm:grid-cols-2">
          {routePages.slice(0, 6).map((r) => (
            <Link key={r.id} to={`/routes/${r.id}`} className="flex items-center justify-between rounded-2xl bg-white p-4 font-semibold transition hover:bg-lime">
              {a.name} → {r.to}
              <span className="text-xs font-normal text-emerald/60">~{r.km} km</span>
            </Link>
          ))}
        </div>
      </Block>
      <Block title="Our fleet">
        <VehicleGrid ids={['tempo', 'urbania', 'minibus', 'bus']} />
      </Block>
    </DetailLayout>
  )
}

