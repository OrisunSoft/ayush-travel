import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, Clock, Route } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import { DestinationCard } from '../components/ui/Cards'
import PlaceGuides from '../components/detail/PlaceGuides'
import SiteRelated from '../components/detail/SiteRelated'
import Img from '../components/ui/Img'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { CtaBand } from '../components/home/Sections'
import { destinationCategories, destinations } from '../data/destinations'
import usePageTitle from '../hooks/usePageTitle'
import { Eyebrow } from '../components/ui/SectionHeading'

export default function Destinations() {
  usePageTitle('Destinations')
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? destinations : destinations.filter((d) => d.category === filter)

  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Where will you go next?"
        text="Hill stations, Jyotirlingas, beaches and heritage sites from Kothrud, Pune. Each place has a short guide, what to see, and two or three related trips — the way a proper travel desk would brief you before you book."
        image="/images/destinations/lonavala.webp"
      />

      <section className="section bg-ivory">
        <div className="container-x">
          <div role="tablist" aria-label="Filter destinations" className="no-scrollbar -mx-4 mb-10 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {destinationCategories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`relative min-h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors ${filter === c ? 'text-emerald' : 'bg-white text-emerald/70 hover:text-emerald'}`}
              >
                {filter === c && <motion.span layoutId="dest-filter" className="absolute inset-0 -z-0 rounded-full bg-lime" />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((d) => (
                <motion.div key={d.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}>
                  <DestinationCard d={d} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x space-y-16 lg:space-y-24">
          {destinations.map((d, i) => (
            <div key={d.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Reveal className={`overflow-hidden rounded-[2rem] ${i % 2 ? 'lg:order-2' : ''}`}>
                <Img src={d.image} alt={d.name} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/2] w-full object-cover transition-transform duration-[1.5s] hover:scale-105" />
              </Reveal>
              <Reveal delay={0.1}>
                <Eyebrow>{d.category}</Eyebrow>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{d.name}</h2>
                <div className="mt-4 space-y-3 text-lg leading-relaxed text-emerald/75">
                  {(d.guide || [d.text]).slice(0, 2).map((p) => <p key={p}>{p}</p>)}
                </div>
                <dl className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    [Route, 'Distance', `~${d.distanceKm} km`],
                    [Clock, 'Ideal trip', d.duration],
                    [CalendarDays, 'Best time', d.bestTime.split(' ·')[0]],
                  ].map(([Icon, k, v]) => (
                    <div key={k} className="rounded-2xl bg-ivory p-4">
                      <Icon className="size-5 text-amber" aria-hidden />
                      <dt className="mt-2 text-xs text-emerald/60">{k}</dt>
                      <dd className="text-sm font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                {d.related?.length > 0 && (
                  <div className="mt-8">
                    <PlaceGuides items={d.related.slice(0, 3)} columns={1} />
                  </div>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button to={`/destinations/${d.id}`} variant="outline">Read full guide</Button>
                  <Button to={`/enquiry?destination=${encodeURIComponent(d.name)}`} variant="emerald">
                    Plan a trip to {d.name.split(' ')[0]}
                  </Button>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <SiteRelated hideDests />
      <CtaBand />
    </>
  )
}
