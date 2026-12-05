import { Compass, HeartHandshake, MapPin, Route } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading, { Eyebrow } from '../components/ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal'
import Carousel from '../components/ui/Carousel'
import Img from '../components/ui/Img'
import { GlowBlobs } from '../components/ui/Decor'
import { CtaBand, WhyUs } from '../components/home/Sections'
import GoogleReviews from '../components/home/GoogleReviews'
import SiteRelated from '../components/detail/SiteRelated'
import { destinations } from '../data/destinations'
import { site } from '../data/site'
import usePageTitle from '../hooks/usePageTitle'

const values = [
  { icon: HeartHandshake, title: 'Personal service', text: 'Every trip is planned directly with you — the route, stops and timings that suit your group.' },
  { icon: Route, title: 'Right vehicle, right route', text: 'We match the vehicle to your group size and the road, from city lanes to ghat sections.' },
  { icon: Compass, title: 'Explore more', text: 'Hill stations, temples, beaches and heritage — we help you discover more of Maharashtra and beyond.' },
  { icon: MapPin, title: 'Rooted in Pune', text: `Based in ${site.area}, serving families, companies, schools and groups across the city.` },
]

export default function About() {
  usePageTitle('About Us')
  return (
    <>
      <PageHero eyebrow="About Us" title={<>Travel together, <span className="text-gradient-light italic">explore more.</span></>} text={`${site.name} is a Pune-based travel company in ${site.area}, offering buses, mini buses, Force Urbania and tempo travellers for every kind of group trip.`} image="/images/destinations/mahabaleshwar.webp" />

      <section className="section bg-ivory">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{site.tagline}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-emerald/75">
              <p>
                Whether it is a family heading to Mahabaleshwar, a company offsite, a wedding party or a school picnic, {site.name} makes group travel simple — one call, the right vehicle and a driver who knows the road.
              </p>
              <p>
                We arrange corporate travel, family trips, pilgrimage tours, wedding transportation, sightseeing, airport transfers, school & college trips and event travel — with vehicles from 12 to 25 seats.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-[2rem] shadow-[var(--shadow-lift)]">
            <img src="/images/fleet-lineup.webp" alt="Ayush Travels vehicles lined up on a hill road" width="2436" height="780" loading="lazy" className="aspect-[4/3] w-full object-cover object-left" />
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="What we value" title="How we work" />
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title} className="h-full rounded-[var(--radius-card)] bg-ivory p-6">
                <Icon className="size-8 text-amber" aria-hidden strokeWidth={1.6} />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald/70">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section relative isolate overflow-hidden bg-emerald-rich text-white">
        <GlowBlobs />
        <div className="container-x">
          <SectionHeading light eyebrow="Gallery" title="Places we take you" />
          <Carousel label="Destination gallery" dark autoplay interval={4000} itemClass="w-[85%] sm:w-[60%] lg:w-[40%]">
            {destinations.map((d) => (
              <figure key={d.id} className="group overflow-hidden rounded-[var(--radius-card)]">
                <Img src={d.image} alt={d.name} className="aspect-[3/2] w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <figcaption className="mt-3 text-sm text-white/75">{d.name}</figcaption>
              </figure>
            ))}
          </Carousel>
        </div>
      </section>

      <WhyUs />
      <SiteRelated />
      <GoogleReviews />
      <CtaBand />
    </>
  )
}
