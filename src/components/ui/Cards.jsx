import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarClock, Clock, MapPin, Route, Users, Check } from 'lucide-react'
import Img from './Img'
import Button from './Button'
import { WhatsAppIcon } from './BrandIcons'
import { whatsappLink } from '../../data/site'
import { fromRate } from '../../data/routes'

export function DestinationCard({ d, className = '' }) {
  return (
    <article className={`shine group relative overflow-hidden rounded-[var(--radius-card)] bg-emerald shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)] ${className}`}>
      <div className="aspect-[4/5] overflow-hidden sm:aspect-[3/4]">
        <Img
          src={d.image}
          alt={d.name}
          className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald via-emerald/30 to-transparent" />
      <span className="absolute top-4 left-4 rounded-full bg-ivory/90 px-3 py-1 text-xs font-semibold text-emerald">
        {d.category}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
        <p className="flex items-center gap-1.5 text-xs font-medium text-lime">
          <MapPin className="size-3.5" aria-hidden /> {d.region}
        </p>
        <h3 className="mt-2 text-2xl font-semibold">{d.name}</h3>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/80">
          <span className="flex items-center gap-1.5"><Route className="size-4" aria-hidden /> ~{d.distanceKm} km</span>
          <span className="flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> {d.duration}</span>
        </div>
        <Link
          to={`/destinations/${d.id}`}
          className="pointer-events-auto mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-lime after:absolute after:inset-0"
          aria-label={`Explore ${d.name}`}
        >
          Explore <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </Link>
      </div>
    </article>
  )
}

export function PackageCard({ p }) {
  return (
    <article className="shine group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Img src={p.image} alt={p.title} className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
        <span className="absolute top-4 left-4 rounded-full bg-emerald/85 px-3 py-1 text-xs font-semibold text-lime backdrop-blur">
          {p.type}
        </span>
        <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-emerald">
          <CalendarClock className="size-3.5" aria-hidden /> {p.days}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-emerald">
          <Link to={`/tour-packages/${p.id}`} className="hover:underline hover:decoration-amber hover:underline-offset-4">{p.title}</Link>
        </h3>
        <ul className="mt-4 space-y-2 text-sm text-emerald/75">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden /> {h}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-emerald/60">
          <span className="font-semibold text-emerald/80">Suggested vehicles:</span> {p.vehicles.join(' · ')}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-emerald/10 pt-5">
          <span className="mr-auto text-sm font-semibold text-amber">Price on request</span>
          <a
            href={whatsappLink(`Hello Ayush Travels, I'm interested in the "${p.title}" (${p.days}) package. Please share the details and price.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-11 place-items-center rounded-full bg-ivory text-emerald transition hover:bg-lime"
            aria-label={`Ask about ${p.title} on WhatsApp`}
          >
            <WhatsAppIcon />
          </a>
          <Button to={`/tour-packages/${p.id}`} size="sm" variant="emerald">
            View tour
          </Button>
        </div>
      </div>
    </article>
  )
}

export function FleetCard({ v }) {
  return (
    <article className="shine group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]">
      <div className="relative overflow-hidden bg-ivory">
        <img
          src={v.image.replace('.webp', '-sm.webp')}
          srcSet={`${v.image.replace('.webp', '-sm.webp')} 600w, ${v.image} 1200w`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt={`Ayush Travels ${v.name}`}
          width="1200"
          height="900"
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-xs font-bold text-emerald">
          <Users className="size-3.5" aria-hidden /> {v.seats}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">
          <Link to={`/fleet/${v.id}`} className="hover:underline hover:decoration-amber hover:underline-offset-4">{v.name}</Link>
        </h3>
        <p className="mt-1 text-sm font-bold text-amber">{fromRate(v.id)}</p>
        <p className="mt-2 text-sm text-emerald/70">{v.bestFor}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {v.tags.map((t) => (
            <span key={t} className="rounded-full border border-emerald/10 bg-ivory px-3 py-1 text-xs font-medium text-emerald/80">{t}</span>
          ))}
        </div>
        <div className="mt-auto flex gap-3 pt-6">
          <Button to={`/enquiry?vehicle=${encodeURIComponent(v.name)}`} size="sm" variant="emerald" className="flex-1">
            Book {v.name}
          </Button>
          <a
            href={whatsappLink(`Hello Ayush Travels, I'd like to check availability of a ${v.name} (${v.seats}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-ivory text-emerald transition hover:bg-lime"
            aria-label={`Check ${v.name} availability on WhatsApp`}
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </article>
  )
}
