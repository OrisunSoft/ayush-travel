import { Link } from 'react-router-dom'
import PageHero from '../components/layout/PageHero'
import EnquiryForm from '../components/EnquiryForm'
import { ContactList } from '../components/ContactBlock'
import MapEmbed from '../components/MapEmbed'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { CtaBand } from '../components/home/Sections'
import SiteRelated from '../components/detail/SiteRelated'
import { site, whatsappLink } from '../data/site'
import usePageTitle from '../hooks/usePageTitle'

export default function Contact() {
  usePageTitle('Contact Us')
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk about your trip" text="Call, WhatsApp or send us a message — we usually reply fastest on WhatsApp.">
        <div className="flex flex-wrap gap-3">
          <Button href={whatsappLink()}>
            <WhatsAppIcon /> WhatsApp
          </Button>
          <Button href={site.phoneHref} variant="ghost">Call {site.phoneDisplay}</Button>
        </div>
      </PageHero>

      <section className="section bg-ivory">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h2 className="text-2xl font-semibold sm:text-3xl">Contact details</h2>
            <div className="mt-6">
              <ContactList />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[2rem] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <h2 className="text-2xl font-semibold sm:text-3xl">Send a message</h2>
            <p className="mt-2 text-sm text-emerald/65">Planning a full trip? Use the <Link to="/enquiry" className="font-semibold text-emerald underline underline-offset-2">trip enquiry form</Link> for a faster quote.</p>
            <div className="mt-6">
              <EnquiryForm compact />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory pb-16 sm:pb-20 lg:pb-28">
        <div className="container-x">
          <MapEmbed className="h-[26rem]" />
        </div>
      </section>
      <SiteRelated />
      <CtaBand />
    </>
  )
}
