import { Link } from 'react-router-dom'
import { ArrowRight, Check, Luggage, MapPin, ShieldCheck, Users } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading, { Eyebrow } from '../components/ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal'
import { FleetCard } from '../components/ui/Cards'
import ServiceIcon from '../components/ui/ServiceIcon'
import Button from '../components/ui/Button'
import Faq from '../components/ui/Faq'
import { GlowBlobs, SoftBlobs } from '../components/ui/Decor'
import { CtaBand, HowItWorks } from '../components/home/Sections'
import RateChartSection from '../components/home/RateChart'
import SiteRelated from '../components/detail/SiteRelated'
import { fleet, seaters, services } from '../data/fleet'
import { fromRate } from '../data/routes'
import { faqs } from '../data/faqs'
import { site } from '../data/site'
import usePageTitle from '../hooks/usePageTitle'

const included = [
  { icon: Users, title: 'Chauffeur with every hire', text: 'A driver who knows Pune, the expressway and the ghat roads stays with your group for the booking.' },
  { icon: MapPin, title: 'Doorstep pick-up', text: `Home, office, hotel, station or airport anywhere in Pune and PCMC. We start from ${site.area}.` },
  { icon: Luggage, title: 'Room for bags', text: 'Roof carriers on travellers, bays on the bus. Tell us suitcase count so we size the vehicle correctly.' },
  { icon: ShieldCheck, title: 'Quote before you confirm', text: 'Per-km rate, minimum kilometres, tolls and permits are written down first. No payment is taken on this website.' },
]

function VehicleProfile({ v, reverse = false }) {
  const options = seaters.filter((s) => s.vehicleId === v.id)
  const shots = v.photos?.length ? v.photos : [{ src: v.image, alt: `Ayush Travels ${v.name}` }]

  return (
    <article id={v.id} className="scroll-mt-36">
      <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${reverse ? 'lg:[&>div:first-child]:order-2' : ''}`}>
        <Reveal>
          <div className="overflow-hidden rounded-[var(--radius-card)] bg-ivory shadow-[var(--shadow-lift)]">
            <img
              src={v.image}
              alt={`Ayush Travels ${v.name} on rent in Pune`}
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <Eyebrow>{v.seats}</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{v.name} on rent</h2>
          <p className="mt-2 text-sm font-bold text-amber">{fromRate(v.id)} · {v.bestFor}</p>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-emerald/80 sm:text-lg">
            {(v.guide || [v.intro]).map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </div>
          {v.chooseWhen && <p className="mt-5 rounded-2xl bg-ivory px-4 py-3 text-sm font-medium text-emerald">{v.chooseWhen}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to={`/fleet/${v.id}`} variant="emerald" size="sm">
              {v.name} details <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button to={`/enquiry?vehicle=${encodeURIComponent(v.name)}`} variant="outline" size="sm">
              Enquire for {v.name}
            </Button>
          </div>
        </Reveal>
      </div>

      {v.features && (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {v.features.map((t) => (
            <li key={t} className="flex items-start gap-3 rounded-2xl border border-emerald/10 bg-white p-4 text-sm font-medium">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-lime">
                <Check className="size-3.5" aria-hidden />
              </span>
              {t}
            </li>
          ))}
        </ul>
      )}

      {options.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {options.map((s) => (
            <Link
              key={s.slug}
              to={`/rent/${s.slug}`}
              className="group rounded-[var(--radius-card)] border border-emerald/10 bg-white p-6 transition hover:border-emerald hover:shadow-[var(--shadow-soft)]"
            >
              <span className="font-display text-4xl font-semibold text-amber">{s.seats}</span>
              <span className="ml-2 text-sm font-semibold">seats</span>
              <p className="mt-3 font-semibold group-hover:text-emerald">{s.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-emerald/70">{s.text}</p>
            </Link>
          ))}
        </div>
      )}

      {shots.length > 1 && (
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {shots.map((p) => (
            <li key={p.src} className="overflow-hidden rounded-2xl bg-ivory">
              <img
                src={p.src.replace('.webp', '-sm.webp')}
                srcSet={`${p.src.replace('.webp', '-sm.webp')} 600w, ${p.src} 1200w`}
                sizes="(min-width: 1024px) 22vw, 50vw"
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
      )}
    </article>
  )
}

export default function BusServices() {
  usePageTitle('Bus Services & Fleet')
  return (
    <>
      <PageHero
        eyebrow="Bus Services & Fleet"
        title="Our vehicles, from 12 seats to a 25-seater bus"
        text="Ayush Travels in Kothrud runs tempo travellers, Force Urbania vans, a 20-seater mini bus and a 25-seater bus with drivers for local Pune work, airport runs and outstation tours."
        image="/images/fleet-lineup.webp"
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/enquiry">Check availability</Button>
          <Button href="#vehicles" variant="ghost">
            See every vehicle <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </PageHero>

      <section className="section relative isolate overflow-clip bg-white">
        <SoftBlobs />
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <Reveal>
            <Eyebrow>Why this fleet</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">One operator in Pune for the whole group</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-emerald/80">
              <p>
                Most groups from Pune do not need a car each. They need one vehicle, one driver and a plan that matches temple timings, flight slots or a wedding schedule. That is what this page is for — so you can see exactly which of our four vehicle types fits your headcount.
              </p>
              <p>
                We are based in {site.area}. Pick-up is from your doorstep in Pune or PCMC. Fares are quoted per kilometre with a published minimum, and we confirm the vehicle before you travel. Call {site.phoneDisplay} or WhatsApp if you are unsure — tell us dates, from–to and how many people, including children.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[2rem] bg-ivory shadow-[var(--shadow-soft)]">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Ayush Travels vehicles by seating</caption>
                <thead className="bg-emerald text-white">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Vehicle</th>
                    <th className="px-5 py-3 font-semibold">Seats</th>
                    <th className="px-5 py-3 font-semibold">From</th>
                  </tr>
                </thead>
                <tbody>
                  {fleet.map((v) => (
                    <tr key={v.id} className="border-t border-emerald/10">
                      <td className="px-5 py-3.5">
                        <a href={`#${v.id}`} className="font-semibold text-emerald hover:underline">{v.name}</a>
                        <p className="mt-0.5 text-xs text-emerald/60">{v.bestFor}</p>
                      </td>
                      <td className="px-5 py-3.5 font-medium">{v.seats}</td>
                      <td className="px-5 py-3.5 font-semibold text-amber">{fromRate(v.id)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ivory" id="vehicles">
        <div className="container-x">
          <SectionHeading
            eyebrow="The vehicles"
            title="Tempo traveller, Urbania, mini bus and bus"
            text="Each type below has seating options, typical uses and photos. Open the vehicle page for rates on that model, or send an enquiry with your date and route."
          />
          <div className="space-y-24">
            {fleet.map((v, i) => (
              <VehicleProfile key={v.id} v={v} reverse={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Every booking" title="What you get with Ayush Travels" text="The same basics apply whether you hire a 12-seater traveller or the 25-seater bus." />
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {included.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title} className="rounded-[var(--radius-card)] border border-emerald/10 bg-ivory p-6">
                <Icon className="size-8 text-amber" aria-hidden strokeWidth={1.6} />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald/70">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="At a glance" title="All seating options" text="Six pages — one for each seater we run. Use these when you already know the headcount." />
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {seaters.map((s) => {
              const v = fleet.find((x) => x.id === s.vehicleId)
              return (
                <RevealItem key={s.slug}>
                  <Link to={`/rent/${s.slug}`} className="group flex h-full flex-col rounded-[var(--radius-card)] border border-emerald/10 bg-white p-6 transition hover:border-emerald hover:shadow-[var(--shadow-soft)]">
                    <p className="text-xs font-semibold tracking-wide text-amber uppercase">{v?.name}</p>
                    <p className="mt-2 font-display text-4xl font-semibold text-emerald">{s.seats}<span className="ml-1 text-lg font-sans font-semibold">seater</span></p>
                    <p className="mt-3 text-sm leading-relaxed text-emerald/70">{s.text}</p>
                    <span className="mt-auto pt-4 text-sm font-semibold text-emerald group-hover:underline">View {s.seats} seater <ArrowRight className="ml-1 inline size-4" aria-hidden /></span>
                  </Link>
                </RevealItem>
              )
            })}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-ivory pt-0">
        <div className="container-x">
          <SectionHeading eyebrow="Quick cards" title="Compare the four types" />
          <RevealGroup className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {fleet.map((v) => (
              <RevealItem key={v.id}>
                <FleetCard v={v} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section relative isolate overflow-hidden bg-emerald-rich text-white" id="services">
        <GlowBlobs />
        <div className="container-x">
          <SectionHeading light eyebrow="Services" title="What we can arrange with these vehicles" text="The same fleet covers corporate travel, family holidays, yatras, weddings, airports and school trips." />
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <RevealItem key={s.id}>
                <Link to={`/services/${s.id}`} className="shine block h-full rounded-[var(--radius-card)] border border-white/10 bg-white/5 p-6 transition duration-500 hover:-translate-y-1.5 hover:border-lime hover:bg-white/10">
                  <ServiceIcon name={s.icon} className="size-8 text-lime" />
                  <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <RateChartSection />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">Before you book a vehicle</h2>
            <p className="mt-4 text-emerald/70">Seating, Urbania vs traveller, driver, pick-up and how the fare is worked out.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Faq items={faqs.fleet} />
          </Reveal>
        </div>
      </section>

      <SiteRelated hideFleet />
      <HowItWorks />
      <CtaBand />
    </>
  )
}
