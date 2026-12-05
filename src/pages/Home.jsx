import Hero from '../components/home/Hero'
import { CtaBand, FleetSection, HowItWorks, PilgrimageSection, RoutesAreasSection, ServicesSection, WhyUs } from '../components/home/Sections'
import CityNetwork from '../components/detail/CityNetwork'
import GoogleReviews from '../components/home/GoogleReviews'
import RateChartSection from '../components/home/RateChart'
import DestinationsShowcase from '../components/home/DestinationsShowcase'
import Faq from '../components/ui/Faq'
import Reveal from '../components/ui/Reveal'
import { routes } from '../data/routes'
import { areas } from '../data/areas'
import { faqs } from '../data/faqs'
import usePageTitle from '../hooks/usePageTitle'
import { Eyebrow } from '../components/ui/SectionHeading'

// City and airport routes only — holiday and temple places already have their own sections above.
const homeRoutes = ['pune-to-mumbai', 'pune-to-mumbai-airport', 'pune-to-nashik', 'pune-to-sambhajinagar']

export default function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <ServicesSection />
      <DestinationsShowcase />
      <CityNetwork />
      <FleetSection />
      <PilgrimageSection />
      <RateChartSection />
      <RoutesAreasSection routes={routes.filter((r) => homeRoutes.includes(r.id))} areas={areas} />
      <HowItWorks />
      <WhyUs />
      <GoogleReviews />
      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">Questions, answered</h2>
            <p className="mt-4 text-emerald/70">Everything you need to know before booking a bus, Urbania or tempo traveller with us.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Faq items={faqs.general} />
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
