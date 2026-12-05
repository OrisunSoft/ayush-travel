import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { site, whatsappLink } from '../data/site'
import { GoogleIcon, WhatsAppIcon } from './ui/BrandIcons'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import MapEmbed from './MapEmbed'

export function ContactList() {
  const items = [
    { icon: Phone, label: 'Call us', value: site.phoneDisplay, href: site.phoneHref },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Chat for quick quotes', href: whatsappLink(), external: true },
    site.email && { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: 'Visit', value: site.address, href: site.mapDirectionsUrl, external: true },
    { icon: GoogleIcon, label: 'Google Business Profile', value: 'Reviews, photos & location', href: site.googleBusinessUrl, external: true },
    { icon: Clock, label: 'Bookings', value: site.hours },
  ].filter(Boolean)

  return (
    <ul className="grid gap-3">
      {items.map(({ icon: Icon, label, value, href, external }) => {
        const inner = (
          <>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald text-lime">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold tracking-wider text-amber uppercase">{label}</span>
              <span className="block font-semibold break-words text-emerald">{value}</span>
            </span>
          </>
        )
        return (
          <li key={label}>
            {href ? (
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-4 rounded-2xl bg-white p-3 transition hover:shadow-[var(--shadow-soft)] hover:ring-2 hover:ring-lime"
              >
                {inner}
              </a>
            ) : (
              <div className="flex items-center gap-4 rounded-2xl bg-white p-3">{inner}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function ContactBlock() {
  return (
    <section className="section bg-white" id="contact">
      <div className="container-x">
        <SectionHeading eyebrow="Find us" title="Visit or call us in Kothrud" />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <ContactList />
          </Reveal>
          <Reveal delay={0.1}>
            <MapEmbed className="h-full min-h-96" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
