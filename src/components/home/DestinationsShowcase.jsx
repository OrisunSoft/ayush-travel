import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, MapPin, Route } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Img from '../ui/Img'
import { SoftBlobs } from '../ui/Decor'
import { destinations } from '../../data/destinations'

// Temple destinations live in the Pilgrimage section, so they are not repeated here.
const holidays = destinations.filter((d) => d.category !== 'Pilgrimage')
const tabs = ['All', ...new Set(holidays.map((d) => d.category))]
const ease = [0.22, 1, 0.36, 1]

function Tile({ d, featured, index }) {
  return (
    <Link
      to={`/destinations/${d.id}`}
      className="shine group relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-emerald text-white shadow-[var(--shadow-soft)] ring-1 ring-emerald/5 transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] sm:min-h-0"
    >
      <Img
        src={d.image}
        alt={d.name}
        sizes={featured ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw'}
        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald via-emerald/35 to-emerald/0 transition-opacity duration-500 group-hover:from-emerald group-hover:via-emerald/55" />

      {/* Top row */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4 sm:p-5">
        <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-emerald">{d.category}</span>
        <span className="glass flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
          <Route className="size-3.5" aria-hidden /> ~{d.distanceKm} km
        </span>
      </div>
      {featured && (
        <span aria-hidden className="absolute top-16 left-6 hidden font-display text-[5.5rem] leading-none font-semibold text-white/15 sm:block">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}

      {/* Bottom content */}
      <div className={featured ? 'p-5 sm:p-8' : 'p-5'}>
        <p className="flex items-center gap-1.5 text-xs font-medium text-lime">
          <MapPin className="size-3.5" aria-hidden /> {d.region}
        </p>
        <h3 className={`mt-2 leading-tight font-semibold ${featured ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-2xl'}`}>{d.name}</h3>
        <p
          className={`text-sm leading-relaxed text-white/80 ${
            featured
              ? 'mt-2 line-clamp-2 sm:mt-3 sm:max-w-lg sm:line-clamp-3'
              : 'mt-2 line-clamp-2 sm:hidden'
          }`}
        >
          {d.text}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 backdrop-blur">
            <Clock className="size-3.5" aria-hidden /> {d.duration}
          </span>
          {featured && (
            <span className="hidden items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 backdrop-blur sm:flex">
              <CalendarDays className="size-3.5" aria-hidden /> {d.bestTime.split(' ·')[0].split(' (')[0]}
            </span>
          )}
          <span className="ml-auto inline-flex h-9 items-center gap-0 overflow-hidden rounded-full bg-white px-2.5 font-semibold text-emerald transition-all duration-500 group-hover:gap-1.5 group-hover:bg-lime group-hover:px-4">
            <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-500 group-hover:max-w-24">Explore</span>
            <ArrowUpRight className="size-4 shrink-0 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  )
}

/**
 * Home page holiday destinations: filter tabs + a featured "bento" grid on
 * tablet/desktop, and a swipe row on phones.
 */
export default function DestinationsShowcase() {
  const [tab, setTab] = useState('All')
  const list = tab === 'All' ? holidays : holidays.filter((d) => d.category === tab)

  return (
    <section className="section relative isolate overflow-hidden bg-white" id="destinations">
      <SoftBlobs />
      <div className="container-x">
        <SectionHeading
          eyebrow="Holidays from Pune"
          title={<>Destinations our <span className="text-gradient-dark italic">travellers love</span></>}
          text="Hill stations, beaches and heritage — each with a ready-to-go tour you can tailor to your group."
          action={
            <div className="flex flex-wrap gap-3">
              <Button to="/destinations" variant="outline">All destinations <ArrowRight className="size-4" aria-hidden /></Button>
              <Button to="/tour-packages" variant="emerald">Tour packages</Button>
            </div>
          }
        />

        {/* Filter tabs */}
        <div role="tablist" aria-label="Filter destinations" className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {tabs.map((t) => {
            const count = t === 'All' ? holidays.length : holidays.filter((d) => d.category === t).length
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`relative flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${tab === t ? 'text-emerald' : 'bg-ivory text-emerald/70 hover:text-emerald'}`}
              >
                {tab === t && <motion.span layoutId="dest-tab" className="absolute inset-0 rounded-full bg-lime shadow-[0_8px_20px_-8px_rgb(200_243_106/0.9)]" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="relative">{t}</span>
                <span className={`relative grid size-5 place-items-center rounded-full text-[10px] ${tab === t ? 'bg-emerald text-lime' : 'bg-white text-emerald/60'}`}>{count}</span>
              </button>
            )
          })}
        </div>

        {/* Phones: swipe row · Tablet/desktop: featured bento grid */}
        <LayoutGroup>
          <motion.ul
            layout
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:auto-rows-[17rem] sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:auto-rows-[15.5rem] lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((d, i) => (
                <motion.li
                  key={d.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.5, ease }}
                  className={`w-[82%] shrink-0 snap-start sm:w-auto ${i === 0 && list.length > 2 ? 'sm:col-span-2 sm:row-span-2' : ''}`}
                >
                  <Tile d={d} featured={i === 0 && list.length > 2} index={i} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  )
}
