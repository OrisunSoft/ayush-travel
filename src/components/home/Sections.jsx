import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, CalendarDays, Headset, MapPin, MessageCircle, Phone, Route, ShieldCheck, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading, { Eyebrow } from '../ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal'
import Button from '../ui/Button'
import Carousel from '../ui/Carousel'
import Img from '../ui/Img'
import ServiceIcon from '../ui/ServiceIcon'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { GlowBlobs, SoftBlobs } from '../ui/Decor'
import { fleet, services } from '../../data/fleet'
import { packages } from '../../data/packages'
import { site, whatsappLink } from '../../data/site'

export function ServicesSection() {
  return (
    <section className="section relative isolate overflow-hidden bg-ivory" id="services">
      <SoftBlobs />
      <div className="container-x">
        <SectionHeading
          eyebrow="What we do"
          title={<>Every journey, <span className="text-gradient-dark italic">one trusted partner</span></>}
          text="From a quick airport drop to a 25-seater bus for a pilgrimage tour, Ayush Travels plans the vehicle, the route and the timings around you."
        />
        <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <RevealItem key={s.id}>
              <Link to={`/services/${s.id}`} className="block h-full rounded-[var(--radius-card)]">
              <motion.div
                whileHover={{ y: -6 }}
                className="shine group h-full rounded-[var(--radius-card)] border border-emerald/10 bg-white p-6 transition-colors duration-500 hover:border-emerald hover:bg-emerald hover:shadow-[var(--shadow-lift)]"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-ivory text-emerald transition-colors duration-500 group-hover:bg-lime">
                  <ServiceIcon name={s.icon} className="size-7" />
                </span>
                <h3 className="mt-5 text-xl font-semibold transition-colors group-hover:text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald/70 transition-colors group-hover:text-white/75">{s.text}</p>
              </motion.div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

export function FleetSection() {
  return (
    <section className="section relative isolate overflow-hidden bg-emerald-rich text-white" id="fleet">
      <GlowBlobs />
      <div aria-hidden className="absolute top-0 right-0 size-[36rem] translate-x-1/3 -translate-y-1/3 rounded-full bg-lime/10 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="Our fleet"
          title={<>From 12 to 25 seats — <span className="text-gradient-light italic">the right ride</span> for every group</>}
          text="Choose from four vehicle types. Not sure which one fits? Tell us your group size and we’ll suggest the best option."
          action={<Button to="/bus-services" variant="lime">View fleet & services <ArrowRight className="size-4" aria-hidden /></Button>}
        />
        {/* One tile per vehicle: photo with its name and seats directly underneath. */}
        <RevealGroup className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {fleet.map((v) => (
            <RevealItem key={v.id} className="h-full">
              <Link
                to={`/fleet/${v.id}`}
                className="shine group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/5 transition duration-500 hover:-translate-y-1.5 hover:border-lime hover:bg-white/10"
              >
                <div className="overflow-hidden">
                  <img
                    src={v.image.replace('.webp', '-sm.webp')}
                    srcSet={`${v.image.replace('.webp', '-sm.webp')} 600w, ${v.image} 1200w`}
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    alt={`Ayush Travels ${v.name}`}
                    width="600"
                    height="450"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center justify-center p-3 text-center sm:p-4">
                  <p className="text-xs font-bold tracking-wide text-amber uppercase sm:text-sm">{v.name}</p>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">{v.seats}</p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

const steps = [
  { icon: MessageCircle, title: 'Tell us your plan', text: 'Call, WhatsApp or fill the enquiry form with dates, pick-up point and group size.' },
  { icon: Route, title: 'Get a route & quote', text: 'We suggest the right vehicle and route, and share a clear quote.' },
  { icon: BadgeCheck, title: 'Confirm your booking', text: 'Confirm with us directly — your vehicle and driver are reserved for you.' },
  { icon: MapPin, title: 'Travel together', text: 'Pick-up from your doorstep and a relaxed ride to every stop on your list.' },
]

export function HowItWorks() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="How booking works" title="Plan your trip in four simple steps" />
        <RevealGroup className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="absolute top-8 right-[12%] left-[12%] hidden h-px border-t border-dashed border-amber/60 lg:block" />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <RevealItem key={title} className="relative text-center">
              <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-emerald text-lime ring-8 ring-white">
                <Icon className="size-7" aria-hidden strokeWidth={1.6} />
                <span className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-amber text-xs font-bold text-emerald">{i + 1}</span>
              </span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-emerald/70">{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

const reasons = [
  { icon: Users, title: 'Vehicles for any group size', text: 'From 12-seater tempo travellers to a 25-seater bus — one call covers the whole trip.' },
  { icon: ShieldCheck, title: 'Direct, local operator', text: 'Based in Kothrud, Pune. You deal with us directly, not a middleman.' },
  { icon: CalendarDays, title: 'Flexible itineraries', text: 'Day trips, weekends, long tours and events planned around your timings.' },
  { icon: Headset, title: 'Easy to reach', text: 'Call or WhatsApp us for quotes, changes and help during your journey.' },
]

export function WhyUs() {
  return (
    <section className="section relative overflow-hidden bg-ivory">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[2rem] shadow-[var(--shadow-lift)]">
            <img src="/images/fleet-lineup.webp" alt="Ayush Travels buses, Force Urbania and tempo traveller" width="2436" height="780" loading="lazy" className="w-full" />
          </div>
          <div className="glass-dark absolute -bottom-6 left-4 hidden max-w-xs animate-float rounded-2xl p-4 text-white shadow-[var(--shadow-lift)] sm:block">
            <p className="font-display text-lg italic">“{site.motto}…”</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow="Why Ayush Travels" title="Your trusted travel partner in Pune" />
          <RevealGroup className="grid gap-5 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title} className="rounded-2xl bg-white p-5">
                <Icon className="size-6 text-amber" aria-hidden />
                <h3 className="mt-3 font-sans text-base font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald/70">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}

export function CtaBand() {
  return (
    <section className="bg-ivory pb-16 sm:pb-20 lg:pb-28">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-emerald-rich px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <img src="/images/hero-poster.webp" alt="" width="848" height="478" loading="lazy" className="animate-kenburns absolute inset-0 -z-20 size-full object-cover opacity-30" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald via-emerald/90 to-emerald/40" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Eyebrow>Ready when you are</Eyebrow>
              <h2 className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">
                Let’s plan your next trip <span className="text-gradient-light italic">together.</span>
              </h2>
              <p className="mt-4 max-w-lg text-white/75">Share your dates and group size — we’ll suggest the right vehicle and send you a quote.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row lg:justify-end">
              <Button href={whatsappLink()} size="lg">
                <WhatsAppIcon /> WhatsApp us
              </Button>
              <Button href={site.phoneHref} variant="ghost" size="lg">
                <Phone className="size-5" aria-hidden /> {site.phoneDisplay}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}


export function RoutesAreasSection({ routes, areas }) {
  return (
    <section className="section bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Popular routes" title="Where Pune travels most" />
          <RevealGroup className="grid gap-3 sm:grid-cols-2">
            {routes.map((r) => (
              <RevealItem key={r.id}>
                <Link to={`/routes/${r.id}`} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-emerald/10 p-4 transition hover:border-emerald hover:bg-emerald hover:text-white">
                  <span>
                    <span className="block font-semibold">Pune → {r.to}</span>
                    <span className="text-xs text-emerald/60 group-hover:text-white/70">~{r.km} km · {r.time}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-amber transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
          <Button to="/routes-fares" variant="outline" className="mt-6">Full routes & fare chart <ArrowRight className="size-4" aria-hidden /></Button>
        </div>
        <div>
          <SectionHeading eyebrow="Areas we serve" title="Doorstep pick-up across Pune" />
          <Reveal className="rounded-[2rem] bg-ivory p-6 sm:p-8">
            <ul className="flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a.id}>
                  <Link to={`/areas/${a.id}`} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${a.home ? 'bg-emerald text-lime' : 'bg-white hover:bg-lime'}`}>
                    <MapPin className="size-4" aria-hidden /> {a.name}{a.home && ' · Head office'}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-emerald/70">
              Pick-up and drop from homes, offices, hotels, stations and the airport anywhere in Pune and Pimpri-Chinchwad — for local, airport and outstation trips.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function PilgrimageSection() {
  const yatras = packages.filter((p) => p.type === 'Pilgrimage')
  return (
    <section className="section relative isolate overflow-hidden bg-white" id="pilgrimage">
      <SoftBlobs />
      <div className="container-x">
        <SectionHeading
          eyebrow="Pilgrimage yatras"
          title={<>Darshan journeys, <span className="text-gradient-dark italic">planned with care</span></>}
          text="Jyotirlingas, Shakti Peeths, Shirdi, Pandharpur, Tirupati and more — early starts, comfortable seats for elders and halts planned around temple timings."
          action={<Button to="/services/pilgrimage-tours" variant="outline">All pilgrimage tours <ArrowRight className="size-4" aria-hidden /></Button>}
        />
        <Carousel label="Pilgrimage tours" autoplay interval={3800} itemClass="w-[78%] sm:w-[44%] lg:w-[23.5%]">
          {yatras.map((p) => (
            <Link key={p.id} to={`/tour-packages/${p.id}`} className="shine group relative block overflow-hidden rounded-[var(--radius-card)] bg-emerald shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]">
              <Img src={p.image} alt={p.title} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 80vw" className="aspect-[3/4] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald via-emerald/30 to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-lime px-3 py-1 text-xs font-bold text-emerald">{p.days}</span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-xl leading-tight font-semibold">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-xs text-white/75">{p.highlights.slice(0, 2).join(' · ')}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-lime">
                  View yatra <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </Carousel>
      </div>
    </section>
  )
}
