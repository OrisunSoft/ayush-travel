import { Link } from 'react-router-dom'
import PageHero from '../components/layout/PageHero'
import { CtaBand } from '../components/home/Sections'
import SiteRelated from '../components/detail/SiteRelated'
import { site } from '../data/site'
import credits from '../data/imageCredits.json'
import usePageTitle from '../hooks/usePageTitle'

function Prose({ children }) {
  return (
    <section className="section bg-ivory">
      <div className="container-x">
        <div className="mx-auto max-w-3xl space-y-8 rounded-[2rem] bg-white p-6 text-emerald/80 shadow-[var(--shadow-soft)] sm:p-12 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-emerald [&_li]:ml-5 [&_li]:list-disc [&_p]:leading-relaxed [&_ul]:space-y-2">
          {children}
        </div>
      </div>
    </section>
  )
}

const contactLine = (
  <>
    call <a className="font-semibold text-emerald underline" href={site.phoneHref}>{site.phoneDisplay}</a>
    {site.email && <> or email <a className="font-semibold text-emerald underline" href={`mailto:${site.email}`}>{site.email}</a></>}
  </>
)

export function Privacy() {
  usePageTitle('Privacy Policy')
  return (
    <>
      <PageHero eyebrow="Privacy Policy" title="Privacy Policy" text={`How ${site.name} handles the information you share with us.`} />
      <Prose>
        <div>
          <h2>Information we collect</h2>
          <p>When you send an enquiry, call us or message us on WhatsApp, we receive the details you choose to share — such as your name, mobile number, email, pick-up location, travel dates, number of passengers and trip requirements.</p>
        </div>
        <div>
          <h2>How we use it</h2>
          <ul>
            <li>To respond to your enquiry, share quotes and confirm bookings.</li>
            <li>To contact you about your trip by phone, SMS, WhatsApp or email.</li>
            <li>To keep basic booking records required for our business.</li>
          </ul>
          <p className="mt-3">We do not sell or rent your personal information. We do not use advertising or tracking cookies on this website.</p>
        </div>
        <div>
          <h2>Third-party services</h2>
          <p>This website links to WhatsApp and embeds Google Maps. When you use them, their own privacy policies apply. Enquiry form submissions are delivered to {site.name} by email.</p>
        </div>
        <div>
          <h2>Payments</h2>
          <p>We do not collect card or bank details on this website. Any payment is arranged directly with {site.name} after your booking is confirmed.</p>
        </div>
        <div>
          <h2>Your choices</h2>
          <p>You can ask us to update or delete the information you shared at any time — {contactLine}.</p>
        </div>
        <p className="text-sm text-emerald/55">Last updated: October 2026</p>
      </Prose>
      <SiteRelated />
      <CtaBand />
    </>
  )
}

export function Terms() {
  usePageTitle('Terms & Conditions')
  return (
    <>
      <PageHero eyebrow="Terms & Conditions" title="Terms & Conditions" text={`General terms for using this website and booking with ${site.name}.`} />
      <Prose>
        <div>
          <h2>Website information</h2>
          <p>Destinations, distances, drive times, packages and any rates shown on this website are for general information and planning only. They are not live fares or seat availability.</p>
        </div>
        <div>
          <h2>Quotes and bookings</h2>
          <ul>
            <li>A booking is confirmed only when {site.name} confirms it to you directly.</li>
            <li>Final fares depend on the vehicle, route, dates, distance and duration. Tolls, parking, state permits and driver allowance may be charged extra unless included in your quote.</li>
            <li>Advance, cancellation and refund terms are shared with your quote and apply to that booking.</li>
          </ul>
        </div>
        <div>
          <h2>During the trip</h2>
          <ul>
            <li>Passengers are responsible for their luggage and belongings.</li>
            <li>The number of passengers should not exceed the vehicle’s seating capacity.</li>
            <li>Routes and timings may change because of traffic, weather, road conditions or government restrictions.</li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <p>For any questions about these terms, {contactLine}.</p>
        </div>
        <div>
          <h2>Photo credits</h2>
          <p className="text-sm">Destination and temple photos are from Wikimedia Commons, used under their licences. Tempo traveller and Urbania photos are Ayush Travels’ own.</p>
          <ul className="mt-2 text-sm">
            {credits.map((c) => (
              <li key={c.id}>
                <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline">{c.file.replace(/\.\w+$/, '')}</a> — {c.author}, {c.license}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-emerald/55">Last updated: October 2026 · See also our <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
      </Prose>
      <SiteRelated />
      <CtaBand />
    </>
  )
}
