import { useSearchParams } from 'react-router-dom'
import { Phone, ShieldCheck } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import EnquiryForm from '../components/EnquiryForm'
import Reveal from '../components/ui/Reveal'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { CtaBand } from '../components/home/Sections'
import SiteRelated from '../components/detail/SiteRelated'
import { site, whatsappLink } from '../data/site'
import usePageTitle from '../hooks/usePageTitle'

export default function Enquiry() {
  usePageTitle('Plan Your Trip')
  const [params] = useSearchParams()
  const defaults = {
    destination: params.get('package') || params.get('destination') || '',
    vehicle: params.get('vehicle') || '',
    service: params.get('service') || '',
  }

  return (
    <>
      <PageHero
        eyebrow="Plan Your Trip"
        title="Tell us about your journey"
        text="Share a few details and Ayush Travels will get back to you with vehicle availability and a quote. No payment is taken online."
        image="/images/hero-poster.webp"
      />
      <section className="section bg-ivory">
        <div className="container-x grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal className="rounded-[2rem] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">Trip enquiry</h2>
            <p className="mt-2 text-sm text-emerald/65">Fields marked <span className="text-amber">*</span> are required.</p>
            <div className="mt-8">
              <EnquiryForm key={params.toString()} defaults={defaults} />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[2rem] bg-emerald p-7 text-white">
              <h2 className="text-2xl font-semibold">Need it faster?</h2>
              <p className="mt-2 text-sm text-white/75">Talk to us directly for urgent bookings and same-day trips.</p>
              <div className="mt-6 grid gap-3">
                <a href={site.phoneHref} className="flex min-h-14 items-center gap-3 rounded-2xl bg-white/10 px-4 transition hover:bg-white/20">
                  <Phone className="size-5 text-lime" aria-hidden /> <span className="font-semibold">{site.phoneDisplay}</span>
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-3 rounded-2xl bg-lime px-4 font-semibold text-emerald transition hover:bg-white">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
              </div>
            </div>
            <div className="flex gap-3 rounded-[2rem] border border-emerald/10 bg-white p-6 text-sm text-emerald/75">
              <ShieldCheck className="size-6 shrink-0 text-amber" aria-hidden />
              <p>Your details are only used to respond to this enquiry. Bookings are confirmed directly with {site.name} — we never ask for card details on this website.</p>
            </div>
          </Reveal>
        </div>
      </section>
      <SiteRelated />
      <CtaBand />
    </>
  )
}
