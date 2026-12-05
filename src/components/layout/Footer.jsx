import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { navLinks, site, whatsappLink } from '../../data/site'
import { fleet, seaters, services } from '../../data/fleet'
import { packages } from '../../data/packages'
import { routes } from '../../data/routes'
import { areas } from '../../data/areas'
import { destinations } from '../../data/destinations'
import { GoogleIcon, socialIcons, WhatsAppIcon } from '../ui/BrandIcons'
import Logo from './Logo'
import MapEmbed from '../MapEmbed'
import { GlowBlobs, Marquee } from '../ui/Decor'

const columns = [
  { title: 'Fleet', links: [...fleet.map((v) => ({ to: `/fleet/${v.id}`, label: `${v.name} on rent` })), ...seaters.map((s) => ({ to: `/rent/${s.slug}`, label: s.title.replace(' on Rent', '') }))] },
  { title: 'Services', links: services.map((s) => ({ to: `/services/${s.id}`, label: s.title })) },
  { title: 'Tour packages', links: packages.map((p) => ({ to: `/tour-packages/${p.id}`, label: p.title })) },
  { title: 'Popular routes', links: routes.filter((r) => r.page).map((r) => ({ to: `/routes/${r.id}`, label: `Pune to ${r.to}` })) },
  { title: 'Destinations', links: destinations.map((d) => ({ to: `/destinations/${d.id}`, label: d.name })) },
  { title: 'Areas we serve', links: areas.map((a) => ({ to: `/areas/${a.id}`, label: a.name })) },
]

const iconBtn = 'grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-lime hover:text-emerald'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative isolate overflow-hidden bg-emerald-rich text-white">
      <GlowBlobs />

      {/* Moving strip of services and destinations */}
      <div className="border-b border-white/10 bg-lime py-3 text-sm font-semibold text-emerald">
        <Marquee
          items={[...services.map((s) => ({ to: `/services/${s.id}`, label: s.title })), ...destinations.map((d) => ({ to: `/destinations/${d.id}`, label: d.name }))]}
          render={(i) => <Link to={i.to} tabIndex={-1} className="hover:underline">{i.label}</Link>}
        />
      </div>

      {/* Contact strip */}
      <div className="relative border-b border-white/10">
        <div className="container-x grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Phone, label: 'Call us', value: site.phoneDisplay, href: site.phoneHref },
            site.email && { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
            { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Quick quotes', href: whatsappLink(), ext: true },
            { icon: MapPin, label: 'Office', value: site.area, href: site.mapDirectionsUrl, ext: true },
          ].filter(Boolean).map(({ icon: Icon, label, value, href, ext }) => (
            <a key={label} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex min-w-0 items-start gap-4 rounded-2xl bg-white/5 p-4 transition hover:bg-white/10">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-lime text-emerald"><Icon className="size-5" aria-hidden /></span>
              <span className="min-w-0">
                <span className="block text-xs text-white/60">{label}</span>
                <span className="block font-semibold wrap-break-word">{label === 'Email' ? value.replace('@', '@\u200b') : value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-14 lg:grid-cols-[1.1fr_3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            {site.tagline}. Buses, mini buses, Force Urbania and tempo travellers with drivers for every kind of journey from {site.area}.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={iconBtn}><WhatsAppIcon /></a>
            <a href={site.googleBusinessUrl} target="_blank" rel="noopener noreferrer" aria-label="Ayush Travels on Google" className={iconBtn}><GoogleIcon /></a>
            {site.socials.map((s) => {
              const Icon = socialIcons[s.name]
              return <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className={iconBtn}><Icon /></a>
            })}
          </div>
          <ul className="mt-8 space-y-3 text-sm">
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-3 text-white/80 hover:text-lime">
                  <Mail className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
                  <span className="min-w-0 wrap-break-word">{site.email.replace('@', '@\u200b')}</span>
                </a>
              </li>
            )}
            <li className="flex items-start gap-3 text-white/80"><MapPin className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden /> {site.address}</li>
          </ul>
          <h2 className="mt-8 font-sans text-xs font-semibold tracking-widest text-amber uppercase">Company</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="text-white/70 hover:text-lime">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
          {columns.map((c) => (
            <div key={c.title}>
              <h2 className="font-sans text-xs font-semibold tracking-widest text-amber uppercase">{c.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l.to}><Link to={l.to} className="text-white/70 transition hover:text-lime">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="container-x relative pb-14">
        <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col justify-center gap-5 p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-amber uppercase">Find us</p>
              <p className="mt-2 font-display text-2xl font-semibold">{site.name}, {site.area}</p>
            </div>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden /> {site.address}</li>
              <li className="flex items-start gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden /> {site.hours}</li>
              <li><a href={site.phoneHref} className="flex items-start gap-3 hover:text-lime"><Phone className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden /> {site.phoneDisplay}</a></li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href={site.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-lime px-5 text-sm font-semibold text-emerald">
                <MapPin className="size-4" aria-hidden /> Get directions
              </a>
              <a href={site.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold hover:bg-white/10">
                <GoogleIcon className="size-4" /> Google profile
              </a>
            </div>
          </div>
          <MapEmbed className="h-72 rounded-none sm:h-80 lg:h-full lg:min-h-80" />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center gap-4 py-6 text-center text-xs text-white/55 lg:flex-row lg:justify-between lg:text-left">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-5">
            <p>© {year} {site.name}. All rights reserved.</p>
            <div className="flex gap-5">
              <Link to="/privacy-policy" className="hover:text-lime">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-lime">Terms &amp; Conditions</Link>
            </div>
          </div>

          {/* Developer credit — text and logo on one line, logo sized to the text */}
          <p className="inline-flex items-center gap-1.5 whitespace-nowrap">
            Developed by
            <a
              href={site.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Developed by ${site.credit.company} (opens in a new tab)`}
              className="inline-flex items-center transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              <img src="/images/orisunsoft-logo.webp" alt={`${site.credit.company} logo`} width="344" height="96" loading="lazy" className="h-7 w-auto" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
