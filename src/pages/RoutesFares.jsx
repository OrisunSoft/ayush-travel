import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Info, Search } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading, { Eyebrow } from '../components/ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { CtaBand } from '../components/home/Sections'
import SiteRelated from '../components/detail/SiteRelated'
import { fareRules, faresUpdatedOn, minDayText, minKmPerDay, rateChart, rateText, routes } from '../data/routes'
import { whatsappLink } from '../data/site'
import usePageTitle from '../hooks/usePageTitle'

function quoteLink(route) {
  return whatsappLink(`Hello Ayush Travels, please share a fare quote for ${route.from} → ${route.to} (approx. ${route.km} km). Date: ___ , Passengers: ___`)
}

function bookLink(r) {
  return whatsappLink(`Hello Ayush Travels, I want to book a ${r.label} (${rateText(r)}). Date: ___ , From: ___ , To: ___`)
}

export default function RoutesFares() {
  usePageTitle('Routes & Fare Chart')
  const [q, setQ] = useState('')
  const list = useMemo(() => routes.filter((r) => `${r.to} ${r.type}`.toLowerCase().includes(q.trim().toLowerCase())), [q])

  return (
    <>
      <PageHero
        eyebrow="Routes & Fares"
        title="Rate chart & popular routes"
        text={`Per-km outstation tariff for every vehicle, with a minimum of ${minKmPerDay} km per day, plus approximate distances and drive times from Kothrud, Pune.`}
        image="/images/destinations/bhimashankar.webp"
      />

      {/* ---------- Rate chart ---------- */}
      <section className="section bg-ivory" id="rate-chart">
        <div className="container-x">
          <SectionHeading eyebrow="Per-km tariff" title="Vehicle rental rate chart" text={`Outstation rates per kilometre. Minimum billing is ${minKmPerDay} km per day. Rates last updated: ${faresUpdatedOn}.`} />

          {/* Table on desktop */}
          <div className="relative hidden overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-soft)] lg:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Vehicle rental rate chart: per km rate, minimum day billing and seating</caption>
              <thead className="bg-emerald text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Vehicle</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Per km rate</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Min {minKmPerDay} km / day</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Seating</th>
                  <th scope="col" className="px-5 py-4 text-right font-semibold"><span className="sr-only">Book</span></th>
                </tr>
              </thead>
              <tbody>
                {rateChart.map((r) => (
                  <tr key={r.slug} className="border-t border-emerald/5 transition-colors odd:bg-ivory/50 hover:bg-lime/20">
                    <th scope="row" className="px-5 py-4">
                      <Link to={`/rent/${r.slug}`} className="font-semibold underline decoration-amber underline-offset-4 hover:text-amber">{r.label}</Link>
                    </th>
                    <td className="px-5 py-4 font-semibold">{rateText(r)}</td>
                    <td className="px-5 py-4">{minDayText(r)}</td>
                    <td className="px-5 py-4 text-emerald/75">{r.seats}</td>
                    <td className="px-5 py-4 text-right">
                      <a href={bookLink(r)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-emerald px-4 font-semibold whitespace-nowrap text-white transition hover:bg-lime hover:text-emerald">
                        <WhatsAppIcon className="size-4" /> Book now
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards on mobile/tablet */}
          <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
            {rateChart.map((r) => (
              <li key={r.slug} className="rounded-2xl bg-white p-5 shadow-[var(--shadow-soft)]">
                <Link to={`/rent/${r.slug}`} className="font-display text-xl font-semibold underline decoration-amber underline-offset-4">{r.label}</Link>
                <p className="mt-2 text-lg font-bold text-emerald">{rateText(r)}</p>
                <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                  <dt className="text-emerald/60">Min {minKmPerDay} km/day</dt>
                  <dd className="text-right font-semibold">{minDayText(r)}</dd>
                  <dt className="text-emerald/60">Seating</dt>
                  <dd className="text-right font-semibold">{r.seats}</dd>
                </dl>
                <a href={bookLink(r)} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-full bg-emerald px-4 text-sm font-semibold text-white">
                  <WhatsAppIcon className="size-4" /> Book now
                </a>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-2xl font-semibold">Fare rules</h3>
          <RevealGroup className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fareRules.map((f) => (
              <RevealItem key={f.title} className="h-full rounded-2xl border-l-4 border-amber bg-white p-5">
                <p className="font-semibold">{f.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-emerald/75">{f.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-6 flex gap-3 rounded-2xl bg-amber/10 p-5 text-sm text-emerald/80">
            <Info className="size-5 shrink-0 text-amber" aria-hidden />
            <p>These are not live fares or seat bookings. Your final fare depends on the route, dates and duration and is confirmed by Ayush Travels when you book. Local city packages and airport transfers are quoted separately.</p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Routes ---------- */}
      <section className="section bg-white" id="routes">
        <div className="container-x">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Popular routes</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Routes from Pune</h2>
            </div>
            <label className="relative block w-full sm:w-72">
              <span className="sr-only">Search routes</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-emerald/50" aria-hidden />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a destination" className="field pl-11" />
            </label>
          </div>

          <div className="relative hidden overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-soft)] md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Approximate distance and travel time from Pune to popular destinations</caption>
              <thead className="bg-emerald text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Route</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Type</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Approx. distance</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Approx. drive time</th>
                  <th scope="col" className="px-6 py-4 text-right font-semibold">Fare</th>
                </tr>
              </thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.id} className="border-t border-emerald/5 transition-colors odd:bg-ivory/50 hover:bg-lime/20">
                    <th scope="row" className="px-6 py-4 font-semibold">
                      {r.page ? <Link to={`/routes/${r.id}`} className="underline decoration-amber underline-offset-4 hover:text-amber">{r.from} → {r.to}</Link> : <>{r.from} → {r.to}</>}
                    </th>
                    <td className="px-6 py-4"><span className="rounded-full bg-ivory px-3 py-1 text-xs font-medium">{r.type}</span></td>
                    <td className="px-6 py-4">~{r.km} km</td>
                    <td className="px-6 py-4">{r.time}</td>
                    <td className="px-6 py-4 text-right">
                      <a href={quoteLink(r)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-emerald px-4 font-semibold text-white transition hover:bg-lime hover:text-emerald">
                        <WhatsAppIcon className="size-4" /> Get quote
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="grid gap-3 md:hidden">
            {list.map((r) => (
              <li key={r.id} className="rounded-2xl bg-ivory p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold">{r.page ? <Link to={`/routes/${r.id}`} className="underline decoration-amber underline-offset-4">{r.from} → {r.to}</Link> : <>{r.from} → {r.to}</>}</p>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-xs">{r.type}</span>
                </div>
                <p className="mt-1 text-sm text-emerald/70">~{r.km} km · {r.time}</p>
                <a href={quoteLink(r)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald px-4 text-sm font-semibold text-white">
                  <WhatsAppIcon className="size-4" /> Get fare quote
                </a>
              </li>
            ))}
          </ul>
          {list.length === 0 && (
            <p className="rounded-2xl bg-ivory p-6 text-center text-emerald/70">
              No route found.{' '}
              <a className="font-semibold underline" href={whatsappLink(`Hello Ayush Travels, I need a quote for a trip to ${q}.`)} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a> — we travel across India.
            </p>
          )}
          <p className="mt-4 text-xs text-emerald/60">Distances and drive times are approximate and for planning only.</p>
          <Button to="/enquiry" variant="emerald" className="mt-8">Plan your trip</Button>
        </div>
      </section>
      <SiteRelated />
      <CtaBand />
    </>
  )
}
