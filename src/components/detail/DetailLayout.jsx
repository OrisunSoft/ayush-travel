import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Phone } from 'lucide-react'
import PageHero from '../layout/PageHero'
import Button from '../ui/Button'
import Faq from '../ui/Faq'
import Reveal from '../ui/Reveal'
import { SoftBlobs } from '../ui/Decor'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { CtaBand } from '../home/Sections'
import CityNetwork from './CityNetwork'
import SiteRelated from './SiteRelated'
import { site, whatsappLink } from '../../data/site'
import usePageTitle from '../../hooks/usePageTitle'
import { Eyebrow } from '../ui/SectionHeading'

/**
 * Shared template for all detail pages (vehicles, seaters, services, tours,
 * destinations, routes, areas): hero, main content + sticky booking card,
 * FAQs and related links.
 */
export default function DetailLayout({ crumb, title, text, image, facts = [], waMessage, enquiryQuery = '', faqs = [], related = [], relatedTitle = 'You may also like', showCities = false, connectSite = false, siteRelated = {}, children }) {
  usePageTitle(typeof title === 'string' ? title : crumb)
  const wa = whatsappLink(waMessage)
  const heroImage = image && !/\.\w+$/.test(image) ? `${image}.webp` : image

  return (
    <>
      <PageHero eyebrow={crumb} title={title} text={text} image={heroImage}>
        <div className="flex flex-wrap gap-3">
          <Button to={`/enquiry${enquiryQuery}`}>Get a quote</Button>
          <Button href={wa} variant="ghost">
            <WhatsAppIcon className="size-5" /> WhatsApp
          </Button>
        </div>
      </PageHero>

      <section className="section relative isolate overflow-clip bg-ivory">
        <SoftBlobs />
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
          <div className="min-w-0 space-y-12">{children}</div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-emerald-rich text-white shadow-[var(--shadow-lift)]">
              <div className="p-7">
                <p className="text-xs font-semibold tracking-[0.2em] text-amber uppercase">Book with {site.name}</p>
                <p className="mt-2 font-display text-2xl font-semibold">Check availability & price</p>
                {facts.length > 0 && (
                  <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                    {facts.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4">
                        <dt className="text-white/60">{k}</dt>
                        <dd className="text-right font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="mt-6 grid gap-3">
                  <Button to={`/enquiry${enquiryQuery}`} className="w-full">Send enquiry</Button>
                  <Button href={wa} variant="ghost" className="w-full">
                    <WhatsAppIcon className="size-5" /> WhatsApp us
                  </Button>
                  <a href={site.phoneHref} className="flex min-h-12 items-center justify-center gap-2 text-sm font-semibold text-lime hover:underline">
                    <Phone className="size-4" aria-hidden /> {site.phoneDisplay}
                  </a>
                </div>
              </div>
              <ul className="space-y-2 bg-white/5 px-7 py-5 text-xs text-white/70">
                {['Doorstep pick-up across Pune', 'Clear quote before you confirm', 'No online payment needed'].map((t) => (
                  <li key={t} className="flex gap-2"><Check className="size-4 shrink-0 text-lime" aria-hidden /> {t}</li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section bg-white">
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Frequently asked questions</h2>
              <p className="mt-4 text-emerald/70">Can’t find your answer? Call or WhatsApp us — we’re happy to help.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <Faq items={faqs} />
            </Reveal>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section bg-ivory">
          <div className="container-x">
            <h2 className="text-2xl font-semibold sm:text-3xl">{relatedTitle}</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="shine group flex min-h-16 items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 font-semibold transition duration-300 hover:-translate-y-1 hover:bg-emerald hover:text-white">
                    <span>
                      {r.label}
                      {r.meta && <span className="mt-0.5 block text-xs font-normal text-emerald/60 group-hover:text-white/70">{r.meta}</span>}
                    </span>
                    <ArrowUpRight className="size-5 shrink-0 text-amber transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {connectSite && <SiteRelated showCities={false} {...siteRelated} />}
      {showCities && <CityNetwork />}
      <CtaBand />
    </>
  )
}

/** Titled content block used inside DetailLayout. */
export function Block({ title, children, eyebrow }) {
  return (
    <Reveal>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {title && <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{title}</h2>}
      <div className="mt-5">{children}</div>
    </Reveal>
  )
}

export function CheckList({ items, cols = 2 }) {
  return (
    <ul className={`grid gap-3 ${cols === 2 ? 'sm:grid-cols-2' : ''}`}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-sm font-medium">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-lime"><Check className="size-3.5" aria-hidden /></span>
          {t}
        </li>
      ))}
    </ul>
  )
}
